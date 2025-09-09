class InvoiceItem {
  final String name;
  final String hsn;
  final int quantity;
  final double price;
  final double gst;
  final double total;

  InvoiceItem({
    required this.name,
    required this.hsn,
    required this.quantity,
    required this.price,
    required this.gst,
    required this.total,
  });
}
