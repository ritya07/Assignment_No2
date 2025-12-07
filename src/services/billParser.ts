interface BillItem {
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

interface BillDetails {
  date: string | null;
  totalAmount: number | null;
  items: BillItem[];
}

const BillParser = {
  parseBill(text: string): BillDetails {
    const lines = text.split(/\r?\n/).map((l) => l.trim()).filter((l) => l.length > 0);

    let date: string | null = null;
    let totalAmount: number | null = null;
    const items: BillItem[] = [];

    // Regex for date (MM/DD/YYYY, MM-DD-YYYY, YYYY-MM-DD)
    const dateRegex = /(\d{1,2}[-/]\d{1,2}[-/]\d{2,4}|\d{4}[-/]\d{1,2}[-/]\d{1,2})/; 
    // Regex for total amount
    const totalRegex = /(?:TOTAL|AMOUNT DUE|BALANCE)[:\s]*\$?(\d+\.\d{2})/i;
    // Regex for bill items: S.No, Description, Quantity String, Rate String, Amount String
    const itemRegex = /^(\d+)\.\s*(.+?)\s+(\d+(?:\.\d+)?\s*(?:kg|litre|packets|pcs)?)\s+\$?(\d+(?:\.\d+)?(?:[ /][a-z]+)?)\s+(\d+(?:\.\d+)?)$/i;

    for (const line of lines) {
      // Try to find date
      if (!date) {
        const dateMatch = line.match(dateRegex);
        if (dateMatch) date = dateMatch[0];
      }

      // Try to find total amount
      if (!totalAmount) {
        const totalMatch = line.match(totalRegex);
        if (totalMatch) totalAmount = parseFloat(totalMatch[1]);
      }

      // Try to find bill items
      const itemMatch = line.match(itemRegex);
      if (itemMatch) {
        const description = itemMatch[2].trim();
        const quantityString = itemMatch[3].trim();
        const unitPriceString = itemMatch[4].trim();
        const totalString = itemMatch[5].trim();

        // Extract numerical quantity, ignoring units
        const quantity = parseFloat(quantityString.match(/(\d+\.?\d*)/)?.[1] || '0');
        // Extract numerical unit price, ignoring currency/units
        const unitPrice = parseFloat(unitPriceString.replace(/[^\d.]/g, '') || '0');
        const total = parseFloat(totalString);

        if (description && quantity > 0 && total > 0) {
          items.push({
            description,
            quantity,
            unitPrice,
            total,
          });
        }
      }
    }

    return {
      date,
      totalAmount,
      items,
    };
  },
};

export default BillParser;
