from fastapi import FastAPI , File , UploadFile
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd

import torch
import numpy as np
import pandas as pd
from sklearn.preprocessing import StandardScaler
from modelArchitecture import L_SCLNet
from modelArchitecture import StarNet
from modelArchitecture import StarBlock
from modelArchitecture import ClassifierHead

from seizurePrediction import predictionOfSeizure
from seizurePrediction import modelLoading

from surgeryPrediction import SurgerymodelLoading
from surgeryPrediction import predictionOfSurgery

app = FastAPI()

import pandas as pd

# Allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For dev only, restrict in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

"""
    This end point is for the prediction of the seizure surgery requirements
    Input : EEG csv file
    Output : Seizure need  surgery or no Seizure
"""

@app.post("/predictSeizureSurgery/")
def upload_csv(csv_file: UploadFile = File(...)):
    df = pd.read_csv(csv_file.file)
    data = df.drop('target',axis = 1).values
    output_aggregate = dict()
    output_aggregate[1]=0
    output_aggregate[0]=0

    result_aggregate = dict()
    result_aggregate[0] = 0
    result_aggregate[1] = 0
    model = modelLoading()
    surgeryModel = SurgerymodelLoading()

    for i in range(3):
        for i in range(2):
            for i in range(10):
                output = predictionOfSeizure(model,data)
                output_aggregate[output] = output_aggregate[output]+1
                
        prediction = max(output_aggregate,key = output_aggregate.get)
        print(output_aggregate)

        if(prediction == 0):
            print("Not Seizure!")
            result_aggregate[0] = result_aggregate[0] + 1
        else:
            print("Seizure")
            result_aggregate[1] = result_aggregate[1] + 1
    result = max(result_aggregate,key = result_aggregate.get)
    surgeryOutput = 0
    if(result == 1):
        output_aggregate = dict()
        output_aggregate[1]=0
        output_aggregate[0]=0

        result_aggregate = dict()
        result_aggregate[0] = 0
        result_aggregate[1] = 0
        

        for i in range(3):
            for i in range(2):
                for i in range(10):
                    output = predictionOfSurgery(model,data)
                    output_aggregate[output] = output_aggregate[output]+1
                    
            prediction = max(output_aggregate,key = output_aggregate.get)
            print(output_aggregate)

            if(prediction == 0):
                print("Not Seizure!")
                result_aggregate[0] = result_aggregate[0] + 1
            else:
                print("Seizure")
                result_aggregate[1] = result_aggregate[1] + 1
            surgeryOutput = max(result_aggregate,key = result_aggregate.get)
            
    return {"result": result,"Surgery": surgeryOutput}