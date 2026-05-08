import sys
try:
    from PyPDF2 import PdfReader
    reader = PdfReader('dist/assets/Yash_Kumar.Resume.pdf')
    for page in reader.pages:
        print(page.extract_text())
except Exception as e:
    print(e)
