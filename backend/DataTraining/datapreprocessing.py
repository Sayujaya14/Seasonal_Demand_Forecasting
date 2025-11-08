import pandas as pd
from datetime import datetime
import os

from functions import timeline_filler, LabelEncoders

class Data_preprocessing(object):
     
    def __init__(self):
        self.df = pd.read_excel("Data.xlsx",sheet_name="data_set")
    
    @staticmethod
    def drop_cols(df):
        df.drop(['EmployeeName','EmployeeEmail','EmployeePhone','EmployeeHireDate','EmployeeJobTitle' , 
         'CustomerName','CustomerEmail','CustomerPhone','WarehouseAddress','WarehouseName' ,'RegionName'
,'PostalCode','CustomerAddress','State','City','ProductName','ProductDescription','TotalItemQuantity','ProductStandardCost','CustomerCreditLimit'],
           axis= 1 , inplace= True)
        df.dropna(inplace=True)
        return df

    @staticmethod   
    def clean_data(df):
        df = df[~(df['Status'] == 'Canceled')]
        df.drop(['Status'],axis= 1,inplace=True)
        df['OrderDate'] = df['OrderDate'].dt.strftime("%Y-%m-1")
        df['OrderDate'] = df['OrderDate'].astype(str)
        df['OrderDate'] = df['OrderDate'].apply(lambda x : datetime.strptime(x,"%Y-%m-%d"))
        df = df.groupby(['CountryName', 'CategoryName', 'ProductListPrice', 'Profit', 'OrderDate'])['OrderItemQuantity'].sum().reset_index()
        df.sort_values(by=['OrderDate'],inplace=True)
        df = df[df['OrderDate'] >= '2015-01-01']

        CountryEncoder = LabelEncoders()
        df['CountryName'] = df['CountryName'].apply(lambda x : CountryEncoder.encode(x))
        try :
            os.mkdir('logs')
        except :
            pass
        CountryEncoder.save_to_json('logs/Countries.json')
        return df
        

    @staticmethod
    def split_by_category(df):
        def fill_timelines(df):
            df = timeline_filler(df)
            df['CountryName'].fillna(df['CountryName'].mode()[0], inplace=True)
            df['ProductListPrice'] = df['ProductListPrice'].interpolate(method='linear', inplace=False)
            df['OrderItemQuantity'] = df['OrderItemQuantity'].interpolate(method='linear', inplace=False)
            df.drop('Profit',axis=1,inplace=True)
            return df

        categories = df['CategoryName'].unique()
        categories_dict = dict()

        for i in categories :
            categories_dict[i] = fill_timelines(df[df['CategoryName'] == i])
            categories_dict[i].drop(['CategoryName'],axis=1,inplace=True)

        return categories_dict
    

    def preprocessing_pipeline(self):
        df = self.df
        pipeline = df.pipe(self.drop_cols).pipe(self.clean_data).pipe(self.split_by_category)
        return pipeline

    

