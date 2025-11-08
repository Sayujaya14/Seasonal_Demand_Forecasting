from datapreprocessing import Data_preprocessing
from training_pipelines import Storage_train, setup_files,VideoCard_train,MotherBoard_train,CPU_train,RAM_train
from datetime import datetime 
from storage import Table_obj
from detection import Storage_detect,CPU_detect,VideoCard_detect,MotherBoard_detect,RAM_detect
import pandas as pd


def Model_training():
    today = datetime.now()
    if today.day != 0:
        Data_processing = Data_preprocessing()
        Categories = Data_processing.preprocessing_pipeline()
        cats = ['Storage','CPU','RAM','MotherBoard','VideoCard']

        path = r"DB"

        for i in cats:

            if i == 'MotherBoard':
              df = Categories['Mother Board'][['OrderDate','OrderItemQuantity']]

            elif i == 'VideoCard':
                df = Categories['Video Card'][['OrderDate','OrderItemQuantity']]
            
            else:
                df = Categories[i][['OrderDate','OrderItemQuantity']]
            df = df.groupby('OrderDate')['OrderItemQuantity'].sum().reset_index()
            storage = Table_obj(path=path,category=i,tablename="Data")
            storage.add_data(df=df)


        setup_files()
        Storage_train(Categories['Storage'])
        VideoCard_train(Categories['Video Card'])
        MotherBoard_train(Categories['Mother Board'])
        CPU_train(Categories['CPU'])
        RAM_train(Categories['RAM'])

        df = Categories['Storage']
        df = Storage_detect(df)
        df = df.groupby('OrderDate')['OrderItemQuantity'].sum().reset_index()
        storage = Table_obj(path=path,category='Storage',tablename="Forecast")
        storage.add_data(df=df)

        df = Categories['CPU']
        df = CPU_detect(df)
        df = df.groupby('OrderDate')['OrderItemQuantity'].sum().reset_index()
        cpu = Table_obj(path=path, category='CPU', tablename="Forecast")
        cpu.add_data(df=df)

        df = Categories['RAM']
        df = RAM_detect(df)
        df = df.groupby('OrderDate')['OrderItemQuantity'].sum().reset_index()
        ram = Table_obj(path=path, category='RAM', tablename="Forecast")
        ram.add_data(df=df)

        df = Categories['Mother Board']
        df = MotherBoard_detect(df)
        df = df.groupby('OrderDate')['OrderItemQuantity'].sum().reset_index()
        motherboard = Table_obj(path=path, category='MotherBoard', tablename="Forecast")
        motherboard.add_data(df=df)

        df = Categories['Video Card']
        df = VideoCard_detect(df)
        df = df.groupby('OrderDate')['OrderItemQuantity'].sum().reset_index()
        videocard = Table_obj(path=path, category='VideoCard', tablename="Forecast")
        videocard.add_data(df=df)

Model_training()