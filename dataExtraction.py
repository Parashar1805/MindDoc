import csv

def extract_row(input_file, output_file, target_column, target_value):
    """
    Extract a row based on target column and value and save it to a new CSV file.

    Parameters:
    - input_file: Path to the input CSV file.
    - output_file: Path to the output CSV file.
    - target_column: The column to search for the target value.
    - target_value: The value you're searching for in the target column.
    """
    # Open the input CSV file
    with open(input_file, mode='r', newline='') as infile:
        reader = csv.DictReader(infile)

        # Initialize a flag to check if the target row is found
        target_row = None

        # Loop through each row in the CSV file
        for row in reader:
            if row[target_column] == target_value:
                target_row = row
                break
                

        if target_row is not None:
            # Write the row to the output file
            with open(output_file, mode='w', newline='') as outfile:
                fieldnames = reader.fieldnames  # Use the same fieldnames as the input CSV
                writer = csv.DictWriter(outfile, fieldnames=fieldnames)

                writer.writeheader()  # Write the header
                writer.writerow(target_row)  # Write the target row

            print(f"Row with {target_column} = {target_value} saved to {output_file}")
        else:
            print(f"No row found with {target_column} = {target_value}")

# Example Usage
input_file = 'CHB_MIT_Dataset/seizureSurgery.csv'  # Path to your input CSV file
output_file = 'seizure.csv'  # Path to save the output CSV
target_column = 'target'  # Column to search (replace with actual column name)
target_value = '1'  # The value you're looking for in that column

extract_row(input_file, output_file, target_column, target_value)
