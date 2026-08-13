import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { useCallback } from "react";
import api from "../api/axiosInstance";
import ExpenseCard from "../components/ExpenseCard";

async function fetchExpenses() {
  const response = await api.get("/expenses");
  return response.data;
}

async function fetchStats() {
  const response = await api.get("/expenses/stats");
  return response.data;
}

function Dashboard() {
  const queryClient = useQueryClient();

  const {
    data: expenseList = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["expenses"],
    queryFn: fetchExpenses,
    staleTime: 1000 * 60 * 2,
  });

  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ["stats"],
    queryFn: fetchStats,
    staleTime: 1000 * 60 * 2,
  });

  const deleteExpenseMutation = useMutation({
    mutationFn: async (id) => {
      await api.delete(`/expenses/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["expenses"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
  });

  const handleDelete = useCallback(
    (id) => {
      deleteExpenseMutation.mutate(id);
    },
    [deleteExpenseMutation],
  );

  // Top category from stats
  const topCategory = stats?.byCategory
    ? Object.entries(stats.byCategory).sort((a, b) => b[1] - a[1])[0]?.[0]
    : "None";

  if (isLoading || statsLoading)
    return <p className="p-10 text-gray-500 text-center">Loading...</p>;

  if (isError)
    return (
      <p className="p-10 text-red-500 text-center">Error: {error.message}</p>
    );

  return (
    <div className="p-10 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        <div
          className="bg-blue-50 border border-blue-200
                        rounded-xl p-6 text-center"
        >
          <p className="text-sm text-blue-600 font-medium mb-1">Total Spent</p>
          <p className="text-3xl font-bold text-blue-700">
            ₹{stats?.total || 0}
          </p>
        </div>

        <div
          className="bg-green-50 border border-green-200
                        rounded-xl p-6 text-center"
        >
          <p className="text-sm text-green-600 font-medium mb-1">
            Total Expenses
          </p>
          <p className="text-3xl font-bold text-green-700">
            {stats?.count || 0}
          </p>
        </div>

        <div
          className="bg-purple-50 border border-purple-200
                        rounded-xl p-6 text-center"
        >
          <p className="text-sm text-purple-600 font-medium mb-1">
            Top Category
          </p>
          <p className="text-3xl font-bold text-purple-700 capitalize">
            {topCategory}
          </p>
        </div>
      </div>

      {/* Expense List */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Your Expenses</h2>

        {expenseList.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p className="text-lg">No expenses yet.</p>
            <p className="text-sm mt-1">
              Add your first expense to get started.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {expenseList.map((item) => (
              <ExpenseCard
                key={item._id}
                expense={item}
                onDelete={() => handleDelete(item._id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
