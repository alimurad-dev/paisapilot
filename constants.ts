export const APP_NAME = "PaisaPilot";

export const CATEGORIES = [
  "Electronics",
  "Fashion",
  "Home & Kitchen",
  "Beauty",
  "Grocery",
  "Sports"
];

export const PYTHON_SCRAPER_TEMPLATE = `
import requests
from bs4 import BeautifulSoup
import time
import json

# PaisaPilot Scraper Module
# Target: Example E-commerce Site

def scrape_product(url):
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
    }
    
    try:
        response = requests.get(url, headers=headers)
        if response.status_code != 200:
            return None
            
        soup = BeautifulSoup(response.content, 'html.parser')
        
        # Selectors (Example)
        title = soup.select_one('h1.product-title').text.strip()
        price_str = soup.select_one('.price-tag').text.replace('$', '').strip()
        stock_status = "In Stock" if "In Stock" in soup.text else "Out of Stock"
        
        return {
            "name": title,
            "price": float(price_str),
            "stock": stock_status,
            "timestamp": time.time()
        }
        
    except Exception as e:
        print(f"Error scraping {url}: {e}")
        return None

# Scheduler function
def run_batch_job(product_urls):
    results = []
    for url in product_urls:
        data = scrape_product(url)
        if data:
            results.append(data)
        time.sleep(2) # Polite scraping delay
    
    # Send to PaisaPilot Backend API
    # requests.post('https://api.paisapilot.com/update-inventory', json=results)
    print(json.dumps(results, indent=2))

if __name__ == "__main__":
    run_batch_job(["https://store.example.com/product/123"])
`;