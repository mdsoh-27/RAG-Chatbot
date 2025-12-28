from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_community.vectorstores import FAISS
import os

def ingest_docs():
    print("Loading PDF documents...")
    docs = []
    for file in os.listdir("data/docs"):
        if file.endswith(".pdf"):
            loader = PyPDFLoader(f"data/docs/{file}")
            docs.extend(loader.load())
    
    print(f"Loaded {len(docs)} pages from PDF files")

    print("Splitting documents into chunks...")
    splitter = RecursiveCharacterTextSplitter(
        chunk_size=800,
        chunk_overlap=100
    )

    chunks = splitter.split_documents(docs)
    print(f"Created {len(chunks)} chunks")

    print("Creating embeddings using HuggingFace (this may take a minute on first run)...")
    embeddings = HuggingFaceEmbeddings(
        model_name="sentence-transformers/all-MiniLM-L6-v2"
    )
    
    print("Building FAISS vector store...")
    db = FAISS.from_documents(chunks, embeddings)
    db.save_local("faiss_index")

    print(f"FAISS index created successfully with {len(chunks)} chunks!")
    print("Ready to use with Groq API!")

if __name__ == "__main__":
    ingest_docs()
