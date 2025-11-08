import sys
import os
import pandas as pd
import json

# Add DataTraining directory to path (parent directory of Dashboard_INFO)
sys.path.insert(1, os.path.join(os.path.dirname(os.path.dirname(__file__)), 'DataTraining'))

from storage import retrieve_data

class VideoCard_page(object):

    def __init__(self):
        # Get the path to Data.xlsx (parent directory of Dashboard_INFO)
        data_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), "Data.xlsx")
        self.df = pd.read_excel(data_path, sheet_name="data_set")

    def VideoCard_table(self, StartDate, EndDate):
        df = self.df

        if not StartDate:
            StartDate = df['OrderDate'].min()
        else:
            StartDate = pd.to_datetime(StartDate)

        if not EndDate:
            EndDate = df['OrderDate'].max()
        else:
            EndDate = pd.to_datetime(EndDate)

        df = df[(df['OrderDate'] >= StartDate) & (df['OrderDate'] <= EndDate)]
        df = df[df['CategoryName'] == 'Video Card']
       
        df['Chipset'] = df['ProductDescription'].str.extract(r'Chipset:([^,]+)', expand=True)

        df.dropna(subset=['Chipset'], inplace=True)
        df = df[['ProductName','Chipset']]

        df['Count'] = df.groupby(['ProductName', 'Chipset'])['ProductName'].transform('count')

        df.sort_values(by='Count', ascending=False, inplace=True)

        out = df.head(5)

        return json.dumps(out.to_dict(orient="records"), default=str, indent=4)
    


    def forecast_data(self, StartDate, EndDate):

        df = self.df

        if not StartDate:
            StartDate = df['OrderDate'].min()
        else:
            StartDate = pd.to_datetime(StartDate)

        if not EndDate:
            EndDate = df['OrderDate'].max()
        else:
            EndDate = pd.to_datetime(EndDate)

        # Get the path to DB directory (parent directory of Dashboard_INFO)
        db_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), "DB")
        data = retrieve_data(path=db_path, category='VideoCard', tablename='Data', StartDate=pd.to_datetime(StartDate), EndDate=pd.to_datetime(EndDate))
        forecast = retrieve_data(path=db_path, category='VideoCard', tablename='Forecast', StartDate=pd.to_datetime(StartDate), EndDate=pd.to_datetime(EndDate))

        out = dict()
        Data=json.loads(data)
        Forecast=json.loads(forecast)

        out['date']=[i['OrderDate'] for i in Data]
        out['stock']=[i['OrderItemQty'] for i in Data]
        out['demand']=[i['OrderItemQty'] for i in Forecast]

        # out['Data'] = json.loads(data)
        # out['Forecast'] = json.loads(forecast)

        return json.dumps(out, default=str, indent=4)
        
        
       

    

        


