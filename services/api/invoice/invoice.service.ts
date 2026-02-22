import api from "@/services/BaseUrl";

const getInvoice = (id: string) => {
  return api.get(`/invoices/${id}`);
};

const getInvoices = () => {
  return api.get("/invoices");
};

const InvoiceService = {
  getInvoice,
  getInvoices,
};

export default InvoiceService;
