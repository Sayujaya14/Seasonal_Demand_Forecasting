import sys
import os
# Add parent directory to path to access Dashboard_INFO
sys.path.insert(1, os.path.join(os.path.dirname(os.path.dirname(__file__)), 'Dashboard_INFO'))

from Category_page import Category_page
from Inventory_details import Inventory_details
from CPU import CPU_page
from RAM import RAM_page
from Storage import Storage_page
from VideoCard import VideoCard_page
from MotherBoard import MotherBoard_page

import json



class Category_page(object):
    def __init__(self):
        self.Status = None
        self.StartDate = None
        self.EndDate = None
        self.Warehouse = None
    
    def set_params(self,Status, StartDate, EndDate,Warehouse):
        self.StartDate = StartDate
        self.EndDate = EndDate
        self.Warehouse = Warehouse
        self.Status = Status

    def send_data(self):

        Status = self.Status
        StartDate = self.StartDate
        EndDate = self.EndDate
        Warehouse = self.Warehouse

        c = Category_page()
        infoBar = json.loads(c.infoBar(Status,StartDate,EndDate,Warehouse))
        profit_distribution = json.loads(c.profit_distribution(Status,StartDate,EndDate,Warehouse))
        product_details = json.loads(c.product_details(Status,StartDate,EndDate,Warehouse))

        out = dict()
        out['infobar'] = infoBar
        out['profit_distribution'] = profit_distribution
        out['product_details'] = product_details

        return json.dumps(out,default=str,indent=4)
    

# class inventory_details_page(object):
#     def __init__(self,url):
#         url = f"{url}/inventory_page"
#         response = requests.get(url)

#         if response.status_code == 200:
#             self.request = response.json() 
#             print()
#         else :
#             pass
        
#     def send_data(self):

#         StartDate = self.request['StartDate']
#         EndDate = self.request['EndDate']
#         Warehouse = self.request['Warehouse']

#         i = Inventory_details()
#         out = dict()
#         out['customer_fullfillment'] = json.loads(i.customer_fullfillment(StartDate, EndDate, Warehouse))
#         out['inventory_distribution'] = json.loads(i.inventory_distribution(StartDate, EndDate, Warehouse))
#         out['inventory_turnover_ratio'] = json.loads(i.inventory_turnover_ratio(StartDate, EndDate, Warehouse))
#         out['shipping_status'] = json.loads(i.shipping_status(StartDate, EndDate, Warehouse))
#         out['stock_out_rate'] = json.loads(i.stock_out_rate(StartDate, EndDate, Warehouse))
#         return json.dumps(out,default=str,indent=4)

class Inventory_details_page(object):

    def __init__(self):
        self.StartDate = None
        self.EndDate = None
        self.Warehouse = None
    
    def set_params(self, StartDate, EndDate,Warehouse):
        self.StartDate = StartDate
        self.EndDate = EndDate
        self.Warehouse = Warehouse

    def send_data(self):
        StartDate = self.StartDate
        EndDate = self.EndDate
        Warehouse = self.Warehouse

        i = Inventory_details()
        out = dict()
        out['customer_fullfillment'] = json.loads(i.customer_fullfillment(StartDate, EndDate, Warehouse))
        out['inventory_distribution'] = json.loads(i.inventory_distribution(StartDate, EndDate, Warehouse))
        out['inventory_turnover_ratio'] = json.loads(i.inventory_turnover_ratio(StartDate, EndDate, Warehouse))
        out['shipping_status'] = json.loads(i.shipping_status(StartDate, EndDate, Warehouse))
        out['stock_out_rate'] = json.loads(i.stock_out_rate(StartDate, EndDate, Warehouse))
        return json.dumps(out,default=str,indent=4)


class CPU_details_page(object):

    def __init__(self):
        self.StartDate = None
        self.EndDate = None
    
    def set_params(self, StartDate, EndDate):
        self.StartDate = StartDate
        self.EndDate = EndDate

    def send_data(self):
        StartDate = self.StartDate
        EndDate = self.EndDate

        c = CPU_page()
        out = dict()
        out['CPU_table'] = json.loads(c.CPU_table(StartDate, EndDate))
        out['forecast'] = json.loads(c.forecast_data(StartDate, EndDate))
        
        return json.dumps(out, default=str, indent=4)



class Storage_details_page(object):

    def __init__(self):
        self.StartDate = None
        self.EndDate = None
    
    def set_params(self, StartDate, EndDate):
        self.StartDate = StartDate
        self.EndDate = EndDate

    def send_data(self):
        StartDate = self.StartDate
        EndDate = self.EndDate

        s = Storage_page()  # Assuming `Storage_page` is implemented similar to other components
        out = dict()
        out['Storage_table'] = json.loads(s.Storage_table(StartDate, EndDate))
        out['forecast'] = json.loads(s.forecast_data(StartDate, EndDate))
        
        return json.dumps(out, default=str, indent=4)


class MotherBoard_details_page(object):

    def __init__(self):
        self.StartDate = None
        self.EndDate = None
    
    def set_params(self, StartDate, EndDate):
        self.StartDate = StartDate
        self.EndDate = EndDate
        print(StartDate,EndDate)

    def send_data(self):
        StartDate = self.StartDate
        EndDate = self.EndDate

        mb = MotherBoard_page()  # Assuming `MotherBoard_page` is implemented
        out = dict()
        out['MotherBoard_table'] = json.loads(mb.MotherBoard_table(StartDate, EndDate))
        out['forecast'] = json.loads(mb.forecast_data(StartDate, EndDate))
        
        return json.dumps(out, default=str, indent=4)



class RAM_details_page(object):

    def __init__(self):
        self.StartDate = None
        self.EndDate = None
    
    def set_params(self, StartDate, EndDate):
        self.StartDate = StartDate
        self.EndDate = EndDate

    def send_data(self):
        StartDate = self.StartDate
        EndDate = self.EndDate

        r = RAM_page()  # Assuming `RAM_page` is implemented similar to `VideoCard_page` or `CPU_page`
        out = dict()
        out['RAM_table'] = json.loads(r.RAM_table(StartDate, EndDate))
        out['forecast'] = json.loads(r.forecast_data(StartDate, EndDate))
        
        return json.dumps(out, default=str, indent=4)


class VideoCard_details_page(object):

    def __init__(self):
        self.StartDate = None
        self.EndDate = None
    
    def set_params(self,StartDate,EndDate):
        self.StartDate = StartDate
        self.EndDate = EndDate

    def send_data(self):
        StartDate = self.StartDate
        EndDate = self.EndDate
        

        v = VideoCard_page()
        out = dict()
        out['VideoCard_table'] = json.loads(v.VideoCard_table(StartDate,EndDate))
        out['forecast'] = json.loads(v.forecast_data(StartDate, EndDate))
        
        return json.dumps(out,default=str,indent=4)



