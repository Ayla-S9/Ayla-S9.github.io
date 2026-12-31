-- One record per purchase order. Money in integer cents. SQLite 3.
-- Flag only subsequent occurrences of the same vendor, invoice and amount.
CREATE TEMP VIEW tests AS
WITH ranked AS (
 SELECT *, ROW_NUMBER() OVER (
   PARTITION BY supplier, invoice, billed ORDER BY id
 ) AS occurrence
 FROM purchases
)
SELECT id, supplier, invoice, billed, authorized,
       occurrence > 1 AS repeat_bill,
       billed > authorized AS over_po,
       approved = 0 AS no_approval
FROM ranked;

SELECT COUNT(*) AS population, SUM(repeat_bill) AS repeats, SUM(over_po) AS excess,
       SUM(no_approval) AS unsigned, SUM(repeat_bill OR over_po OR no_approval) AS flagged,
       SUM(CASE WHEN over_po THEN billed-authorized ELSE 0 END) / 100.0 AS excess_eur
FROM tests;
