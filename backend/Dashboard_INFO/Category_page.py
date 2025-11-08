import pandas as pd
import json
import numpy as np
import os

class Category_page(object):

    def __init__(self):
        # Get the path to Data.xlsx (parent directory of Dashboard_INFO)
        data_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), "Data.xlsx")
        self.df = pd.read_excel(data_path, sheet_name="data_set")
        

    def infoBar(self,Status,StartDate,EndDate, Warehouse=None):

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
        old_df = df[(df['OrderDate'] < StartDate)]

        info = dict()
        if df.shape[0] == 0:
            return 0
        if Warehouse:
            df = df[df['WarehouseName'] == Warehouse]
        
        info['shipment_rate'] = np.round(df[df['Status'] == Status].shape[0] / df.shape[0] * 100, 2)
        try:
            info['prev_shipment_rate'] = np.round(old_df[old_df['Status'] == Status].shape[0] / old_df.shape[0] * 100, 2)
        except:
            info['prev_shipment_rate'] = 0
        
        category_counts = df['CategoryName'].value_counts()
        info['most_in_category'] = category_counts.idxmax()
        if len(category_counts) == 1:
            info['least_in_category'] = 'Only 1 Category sold'
        else:
            info['least_in_category'] = category_counts.idxmin()

        return json.dumps(info, default=str, indent=4)
    


    def profit_distribution(self,Status,StartDate,EndDate, Warehouse=None):
        
        df = self.df
        df.dropna(inplace=True)
        if not StartDate:
            StartDate = df['OrderDate'].min()
        else:
            StartDate = pd.to_datetime(StartDate)

        if not EndDate:
            EndDate = df['OrderDate'].max()
        else:
            EndDate = pd.to_datetime(EndDate)

        df = df[(df['OrderDate'] >= StartDate) & (df['OrderDate'] <= EndDate)]

        if df.shape[0] == 0:
            return 0
        if Warehouse:
            df = df[df['WarehouseName'] == Warehouse]
        
        profit = dict()

        df = df[df['Status'] == Status]

        for i in df['CategoryName'].unique():
            DF = df[df['CategoryName'] == i]
            total = DF['Profit'].sum()

            profit[i] = total 
        
        return json.dumps(profit, default=str, indent=4)



    def product_details(self,Status,StartDate,EndDate, Warehouse=None):
       
        df = self.df
        df.dropna(inplace=True)
        if not StartDate:
            StartDate = df['OrderDate'].min()
        else:
            StartDate = pd.to_datetime(StartDate)

        if not EndDate:
            EndDate = df['OrderDate'].max()
        else:
            EndDate = pd.to_datetime(EndDate)

        df = df[(df['OrderDate'] >= StartDate) & (df['OrderDate'] <= EndDate)]

        if df.shape[0] == 0:
            return 0
        if Warehouse:
            df = df[df['WarehouseName'] == Warehouse]
        
        df = df[df['Status'] == Status]

        details = dict()

        df = df.sort_values(by='OrderItemQuantity').head(5)
        
        details['CatergoryName'] = df['CategoryName'].tolist()
        details['ProductName'] = df['ProductName'].tolist()
        details['ProductDescription'] = df['ProductDescription'].tolist()
        details['ProductListPrice'] = df['ProductListPrice'].tolist()
        details['OrderItemQuantity'] = df['OrderItemQuantity'].tolist()
        return json.dumps(details, default=str, indent=4) 


