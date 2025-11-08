import joblib
import pandas as pd

def Storage_detect(Data):

    with open(r'../Models/Storage.pkl','rb') as f:
        Model = joblib.load(f)
    predictions = Model.predict(X=None,nsteps=len(Data),exog=Data[['CountryName','ProductListPrice']])

    results = pd.DataFrame({
    'OrderDate': Data['OrderDate'].reset_index(drop=True),
    'OrderItemQuantity': pd.Series(predictions).reset_index(drop=True)
    })
    return results

def CPU_detect(Data):
    with open(r'../Models/CPU.pkl','rb') as f:
        Model = joblib.load(f)
    predictions = Model.predict(X=None,nsteps=len(Data))
    results = pd.DataFrame({
        'OrderDate': Data['OrderDate'].reset_index(drop=True),
        'OrderItemQuantity': pd.Series(predictions).reset_index(drop=True)
    })
    return results


def RAM_detect(Data):
    with open(r'../Models/RAM.pkl','rb') as f:
        Model = joblib.load(f)
    predictions = Model.predict(X=None, nsteps=len(Data))

    results = pd.DataFrame({
        'OrderDate': Data['OrderDate'].reset_index(drop=True),
        'OrderItemQuantity': pd.Series(predictions).reset_index(drop=True)
    })
    return results

def MotherBoard_detect(Data):
    with open(r'../Models/MotherBoard.pkl','rb') as f:
        Model = joblib.load(f)
    predictions = Model.predict(X=None, nsteps=len(Data))

    results = pd.DataFrame({
        'OrderDate': Data['OrderDate'].reset_index(drop=True),
        'OrderItemQuantity': pd.Series(predictions).reset_index(drop=True)
    })
    return results

def VideoCard_detect(Data):
    with open(r'../Models/VideoCard.pkl','rb') as f:
        Model = joblib.load(f)
    predictions = Model.predict(X=None, nsteps=len(Data))

    results = pd.DataFrame({
        'OrderDate': Data['OrderDate'].reset_index(drop=True),
        'OrderItemQuantity': pd.Series(predictions).reset_index(drop=True)
    })
    return results
