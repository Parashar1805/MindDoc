import csv

def extract_rows(input_file, output_file, target_column, target_value):
    """
    Extract all rows based on target column and value and save them to a new CSV file.

    Parameters:
    - input_file: Path to the input CSV file.
    - output_file: Path to the output CSV file.
    - target_column: The column to search for the target value.
    - target_value: The value you're searching for in the target column.
    """
    with open(input_file, mode='r', newline='') as infile:
        reader = csv.DictReader(infile)
        matching_rows = [row for row in reader if row[target_column] == target_value]

    if matching_rows:
        with open(output_file, mode='w', newline='') as outfile:
            fieldnames = matching_rows[0].keys()  # use same fieldnames
            writer = csv.DictWriter(outfile, fieldnames=fieldnames)
            writer.writeheader()
            writer.writerows(matching_rows)

        print(f"{len(matching_rows)} rows with {target_column} = {target_value} saved to {output_file}")
    else:
        print(f"No rows found with {target_column} = {target_value}")

# Example usage
input_file = r'CHB_MIT_Dataset\EEG_Scaled_data.csv'  # Use raw string for Windows paths
output_file = 'seizure.csv'
target_column = 'target'
target_value = '1'

extract_rows(input_file, output_file, target_column, target_value)
