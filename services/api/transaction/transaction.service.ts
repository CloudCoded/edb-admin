import api from "@/services/BaseUrl";

const getTransactions = () => {
  return api.get("/transactions");
};

const TransactionService = {
  getTransactions,
};

export default TransactionService;
