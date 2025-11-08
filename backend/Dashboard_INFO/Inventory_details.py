import pandas as pd
import numpy as np
import json
import os

class Inventory_details(object):

    def __init__(self):
        # Get the path to Data.xlsx (parent directory of Dashboard_INFO)
        data_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), "Data.xlsx")
        self.df = pd.read_excel(data_path, sheet_name="data_set")



    def customer_fullfillment(self,StartDate=None,EndDate=None,Warehouse=None):

        df = self.df
        if not StartDate :
            StartDate = df['OrderDate'].min()
        else :
            StartDate = pd.to_datetime(StartDate)

        if not EndDate:
            EndDate = df['OrderDate'].max()
        else:
            EndDate = pd.to_datetime(EndDate)

        old_df = df[(df['OrderDate'] < StartDate)]

        df = df[(df['OrderDate'] >= StartDate) & (df['OrderDate'] <= EndDate)]
        
        def fullfillement_calc(df):
            if df.shape[0] == 0:
                return 0
            
            df = df[~(df['Status'] == 'Canceled')]
            if Warehouse:
                # df = df[df['WarehouseName'] == Warehouse]  
                df = df[df['WarehouseName'].isin(Warehouse)]
            fullfilled = df[df['Status'] == 'Shipped'].shape[0]
            total = df['Status'].shape[0]

            if total != 0:
                return np.round(fullfilled/total*100,2)
            else :
                return 0

        cust_full_rate = {
            'Previous' : fullfillement_calc(old_df),
            'Present' : fullfillement_calc(df)
        }


        return json.dumps(cust_full_rate, default=str, indent=4)




    def inventory_distribution(self,StartDate=None, EndDate=None, Warehouse=None):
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


        count = dict()

        if df.shape[0] == 0:
            return json.dumps(count, default=str, indent=4)
        
        if Warehouse: 
            df = df[df['WarehouseName'].isin(Warehouse)]

        categories = df['CategoryName'].unique()

        for i in categories:
            counts = df[df['CategoryName'] == i].shape[0]
            count[i] = counts
        # print('Here')
        return json.dumps(count, default=str, indent=4)
    



    def inventory_turnover_ratio(self,StartDate=None,EndDate=None,Warehouse=None):
        df = self.df
        if not StartDate:
            StartDate = df['OrderDate'].min()
        else :
            StartDate = pd.to_datetime(StartDate)

        if not EndDate:
            EndDate = df['OrderDate'].max()
        else:
            EndDate = pd.to_datetime(EndDate)
        
        old_df = df[(df['OrderDate'] < StartDate)]

        df = df[(df['OrderDate'] >= StartDate) & (df['OrderDate'] <= EndDate)]

        def stock_out_calc(df):

            if df.shape[0] == 0:
                return 0
            
            df = df[~(df['Status'] == 'Canceled')]
            if Warehouse: 
                df = df[df['WarehouseName'].isin(Warehouse)]
            total_cost = df['ProductListPrice'].sum()
            total_goods = df['TotalItemQuantity'].sum()

            if total_goods != 0:
                return np.round(total_cost/total_goods,2)
            else :
                return 0
            
        Inv_turn_ratio = {
            'Previous' : stock_out_calc(old_df),
            'Present' : stock_out_calc(df)
        }


        return json.dumps(Inv_turn_ratio, default=str, indent=4)




    def shipping_status(self,StartDate=None, EndDate=None, Warehouse=None):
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

        status = dict()

        if df.shape[0] == 0:
            return json.dumps(status, default=str, indent=4)
        if not Warehouse:
            warehouses = df['WarehouseName'].unique()
            # df = df[df['WarehouseName'] == Warehouse]
        else:
            warehouses=Warehouse

        for i in warehouses:
            Df = df[df['WarehouseName'] == i]

            shipped = Df[Df['Status'] == 'Shipped'].shape[0]
            canceled = Df[Df['Status'] == 'Canceled'].shape[0]
            pending = Df[Df['Status'] == 'Pending'].shape[0]

            out = {'Shipped': shipped, 'Canceled': canceled, 'Pending': pending}

            status[i] = out

        return json.dumps(status, default=str, indent=4)
    

    def stock_out_rate(self,StartDate=None,EndDate=None,Warehouse=None):
        df = self.df
        if not StartDate:
            StartDate = df['OrderDate'].min()
        else :
            StartDate = pd.to_datetime(StartDate)

        if not EndDate:
            EndDate = df['OrderDate'].max()
        else:
            EndDate = pd.to_datetime(EndDate)
        
        old_df = df[(df['OrderDate'] < StartDate)]

        df = df[(df['OrderDate'] >= StartDate) & (df['OrderDate'] <= EndDate)]

        def stock_out_calc(df):

            if df.shape[0] == 0:
                return 0
            if Warehouse: 
                df = df[df['WarehouseName'].isin(Warehouse)]
            stocked_out = df[df['OrderItemQuantity'] > df['TotalItemQuantity']].shape[0]
            total = df.shape[0]

            if total != 0:
                return np.round(stocked_out/total*100,2)
            else :
                return 0
            
        stock_out = {
            'Previous' : stock_out_calc(old_df),
            'Present' : stock_out_calc(df)
        }


        return json.dumps(stock_out, default=str, indent=4)
    

    

