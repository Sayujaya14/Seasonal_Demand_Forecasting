import os
from sqlalchemy.orm import declarative_base, sessionmaker
from sqlalchemy import create_engine, Table, Column, Integer, Date, MetaData, select

import json

import pandas as pd



class Table_obj(object):
    def __init__(self, path,category, tablename):

        try:
            os.makedirs("DB", exist_ok=True)
        except Exception as e:
            raise Exception(f"Unable to create folder: {str(e)}")
        
        db_path = f"{path}/{category}_{tablename}.db"
        if os.path.exists(db_path):
            os.remove(db_path)
        self.engine = create_engine(f"sqlite:///{db_path}")
        self.Session = sessionmaker(bind=self.engine)()

        self.Base = declarative_base()

        class Database(self.Base):
            __tablename__ = tablename
            OrderDate = Column(Date, nullable=False, primary_key=True)
            OrderItemQty = Column(Integer, nullable=False)

        self.Database = Database

        self.Base.metadata.create_all(self.engine)

    def add_data(self, df):
        session = self.Session
        try:
            data = [
                self.Database(OrderDate=row.OrderDate, OrderItemQty=row.OrderItemQuantity)
                for row in df.itertuples()
            ]
            session.add_all(data)
            session.commit()

        except Exception as e:
            session.rollback()
            raise Exception(f"Failed to add data: {str(e)}")
        finally:
            session.close()

def retrieve_data(path, category, tablename, StartDate=None, EndDate=None):
    try:
        # Construct the database path and create the engine
        db_path = f"{path}/{category}_{tablename}.db"
        engine = create_engine(f"sqlite:///{db_path}")
        Session = sessionmaker(bind=engine)
        session = Session()

        # Reflect the existing table dynamically (SQLAlchemy 2.0 style)
        metadata = MetaData()
        table = Table(tablename, metadata, autoload_with=engine)

        # Build query using SQLAlchemy 2.0 style
        stmt = select(table)
        if StartDate and EndDate:
            stmt = stmt.where(table.c.OrderDate >= StartDate, table.c.OrderDate <= EndDate)

        # Fetch all data
        result = session.execute(stmt)
        data = result.all()

        # Convert rows to a list of dictionaries
        data_dict = [dict(row._mapping) for row in data]

        return json.dumps(data_dict, default=str, indent=4)

    except Exception as e:
        raise Exception(f"Error retrieving data: {str(e)}")

    finally:
        session.close()

# data = retrieve_data(path=r'DB',category='Storage',tablename='Data',StartDate=pd.to_datetime('2013-06-01'),EndDate=pd.to_datetime('2020-04-01'))
# print(data)
