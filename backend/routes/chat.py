from flask import Blueprint, request
from rag.chain import get_qa_chain

chat_bp = Blueprint("chat", __name__)

# Load chain once when module is imported (MUCH FASTER!)
print("Loading QA chain... (this happens once at startup)")
qa_chain = get_qa_chain()
print("QA chain loaded and ready!")

@chat_bp.route("/chat", methods=["POST"])
def chat():
    query = request.json.get("question")
    # Reuse the pre-loaded chain instead of creating new one
    result = qa_chain.invoke(query)
    return {"answer": result}
