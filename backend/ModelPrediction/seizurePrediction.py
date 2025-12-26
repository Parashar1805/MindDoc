import torch
import numpy as np
import pandas as pd
from sklearn.preprocessing import StandardScaler
from modelArchitecture import L_SCLNet
from modelArchitecture import StarNet
from modelArchitecture import StarBlock
from modelArchitecture import ClassifierHead

# for test purpose
# Load the dataset
# df = pd.read_csv("../../CHB_MIT_Dataset/nonseizure.csv")
# data = df.drop('target', axis=1).values

# Loading the model
def modelLoading():
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    model = torch.load('./Model/best_l_sclnet_model.pth',weights_only=False,map_location=device)
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

    # Define your model
    model = L_SCLNet(input_channels=23, num_classes=2).to(device)

    model.eval()  # Set the model to evaluation mode
    return model

# Define the prediction function
def predictionOfSeizure(model,data):
    # Initialize the scaler
    scaler = StandardScaler()

    # Fit the scaler on the data (fit on the entire dataset here)
    scaler.fit(data)

    # Transform the data using the fitted scaler
    x_scaled = scaler.transform(data)

    # Assuming each sample has 23 channels and time steps are calculated accordingly
    num_channels = 23
    time_steps = x_scaled.shape[1] // num_channels  # Calculate time steps based on data shape
    X_trimmed = x_scaled[:, :num_channels * time_steps]  # Trim to match the number of channels * time steps
    X_reshaped = X_trimmed.reshape(-1, num_channels, time_steps)  # Reshape the data to (batch_size, channels, time_steps)

    # Convert the reshaped data to a PyTorch tensor
    X_tensor = torch.tensor(X_reshaped, dtype=torch.float32)

    # Make predictions using the model
    with torch.no_grad():  # Disable gradient calculation for inference
        output = model(X_tensor)

    # Assuming the model outputs logits and you're classifying 0 (no seizure) vs 1 (seizure)
    predicted_class = torch.argmax(output, dim=1).item()  # Get the class with highest probability

    return predicted_class

#for testing purpose
# Run the prediction
# output_aggregate = dict()
# output_aggregate[1]=0
# output_aggregate[0]=0

# for i in range(3):
#     for i in range(2):
#         for i in range(10):
#             output = predictionOfSeizure(data)
#             output_aggregate[output] = output_aggregate[output]+1
            
#     prediction = max(output_aggregate,key = output_aggregate.get)
#     print(output_aggregate)

#     if(prediction == 0):
#         print("Not Seizure!")
#     else:
#         print("Seizure")

