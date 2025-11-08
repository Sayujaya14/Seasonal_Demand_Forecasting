import json
class LabelEncoders(object):
    def __init__(self):
        self.repo = dict()
        self.count = 0
 
    def encode(self, data)->int:
        if data not in self.repo:
            self.repo[data] = self.count
            self.count += 1
        return self.repo[data]  # Return the existing encoding if it already exists
 
    def decode(self, key):
        for i in self.repo:
            if self.repo[i] == key:
                return i
            
    def save_to_json(self, file_path):
        with open(file_path, 'w') as file:
            json.dump(self.repo, file, indent=4)


import pandas as pd
def timeline_filler(df):
    timelines = pd.DataFrame(df['OrderDate'])
    timelines['OrderDate'] = pd.to_datetime(timelines['OrderDate'])
    timelines.set_index('OrderDate', inplace=True)
    timelines = timelines.resample('M').size().reset_index(name='OrderCount')
    timelines.drop(['OrderCount'], axis=1, inplace=True)
    timelines['OrderDate'] = pd.to_datetime(timelines['OrderDate'].dt.strftime('%Y-%m-1'))
    df['OrderDate'] = pd.to_datetime(df['OrderDate'])
    df = df.merge(timelines, on='OrderDate', how='right')
    return df