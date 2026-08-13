import { memo } from "react";

interface ExpenseCardProps {
  expense: {
    title: string;
    amount: number;
    category: string;
    date: Date;
  };
  onDelete?: () => void;
}

const categoryColors: Record<string, string> = {
  food: "bg-orange-100 text-orange-700",
  transport: "bg-blue-100 text-blue-700",
  shopping: "bg-pink-100 text-pink-700",
  entertainment: "bg-purple-100 text-purple-700",
  health: "bg-green-100 text-green-700",
  other: "bg-gray-100 text-gray-700",
};

const ExpenseCard = memo(function ExpenseCard({
  expense,
  onDelete,
}: ExpenseCardProps) {
  return (
    <div className="p-4 border rounded-lg shadow-sm">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold text-lg">{expense.title}</h3>

          <p className="text-xl font-bold mt-2">
            ₹{expense.amount}
          </p>

          <p
            className={`inline-block px-2 py-1 mt-2 rounded-full text-xs font-medium ${
              categoryColors[expense.category] || categoryColors.other
            }`}
          >
            {expense.category}
          </p>

          <p className="text-sm text-gray-500 mt-2">
            {new Date(expense.date).toLocaleDateString()}
          </p>
        </div>

        {onDelete && (
          <button
            onClick={onDelete}
            className="px-3 py-1 text-sm text-red-600 border border-red-200 rounded"
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
});

export default ExpenseCard;