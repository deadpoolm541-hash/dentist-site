import pandas as pd

def extract_filtered_records(excel_file_path):
    try:
        # Read the Excel file
        df = pd.read_excel(excel_file_path)
        
        # Check if required columns exist in the DataFrame
        required_columns = ['title', 'phone', 'website', 'reviewsCount']
        for col in required_columns:
            if col not in df.columns:
                raise ValueError(f"Required column '{col}' is missing from the Excel file.")

        # Convert 'reviewsCount' to numbers in case they are read as text (errors='coerce' turns invalid data into NaN)
        df['reviewsCount'] = pd.to_numeric(df['reviewsCount'], errors='coerce')

        # Filter conditions: 
        # 1. 'website' is blank (NaN, empty string, or whitespace)
        is_blank_website = df['website'].isna() | (df['website'].astype(str).str.strip() == '')
        
        # 2. 'reviewsCount' is strictly greater than 100
        has_high_reviews = df['reviewsCount'] > 100
        
        # Apply both filters using the `&` (AND) operator
        filtered_df = df[is_blank_website & has_high_reviews]

        # Select only the 'title' and 'phone' columns
        results = filtered_df[['title', 'phone']]
        
        # Print the results
        print(f"Found {len(results)} records with a blank website and >100 reviews:\n")
        for index, row in results.iterrows():
            print(f"Title: {row['title']}")
            print(f"Phone: {row['phone']}")
            print("-" * 20)
            
        return results

    except Exception as e:
        print(f"An error occurred: {e}")

if __name__ == "__main__":
    # Replace 'your_data.xlsx' with the actual path to your Excel file
    excel_file = 'newyork.xlsx' 
    
    # Run the function
    extract_filtered_records(excel_file)
