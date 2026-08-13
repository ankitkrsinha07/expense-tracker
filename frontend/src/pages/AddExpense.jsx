import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useNavigate } from "react-router-dom"
import api from "../api/axiosInstance"
import { useForm } from "react-hook-form"

function AddExpense() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting }
  } = useForm({
    defaultValues: {
      title: "",
      amount: "",
      category: "",
      date: "",
      notes: ""
    }
  })

  const addExpenseMutation = useMutation({
    mutationFn: async (data) => {
      const response = await api.post("/expenses", {
        ...data,
        amount: Number(data.amount),
        date: new Date(data.date)
      })
      return response.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["expenses"] })
      queryClient.invalidateQueries({ queryKey: ["stats"] })
      reset()
    },
    onError: (error) => {
      setError("root", {
        message: error.response?.data?.error || error.message
      })
    }
  })

  async function onSubmit(data) {
    await addExpenseMutation.mutateAsync(data)
  }

  const inputClass = (hasError) =>
    `w-full px-4 py-3 border rounded-lg text-base
    outline-none transition-all
    ${hasError
      ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
      : "border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
    }`

  const labelClass = "block text-sm font-bold text-gray-700 mb-1"
  const errorText = "text-red-500 text-xs mt-1 mb-3"

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-lg mx-auto bg-white rounded-2xl
                      shadow-md p-10">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-1">
            Add Expense
          </h1>
          <p className="text-gray-500 text-sm">
            Track where your money is going
          </p>
        </div>

        {/* Success Message */}
        {addExpenseMutation.isSuccess && (
          <div className="bg-green-50 border border-green-200
                          text-green-700 px-4 py-3 rounded-lg
                          mb-6 text-sm flex items-center
                          justify-between">
            <span>✅ Expense added successfully</span>
            <button
              onClick={() => navigate("/")}
              className="text-blue-600 underline bg-transparent
                         border-none cursor-pointer text-sm
                         font-medium"
            >
              View Dashboard
            </button>
          </div>
        )}

        {/* Root Error */}
        {errors.root && (
          <div className="bg-red-50 border border-red-200
                          text-red-600 px-4 py-3 rounded-lg
                          mb-6 text-sm">
            {errors.root.message}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-5">

          {/* Title */}
          <div>
            <label className={labelClass}>
              Title
            </label>
            <input
              {...register("title", {
                required: "Title is required",
                minLength: {
                  value: 2,
                  message: "Title must be at least 2 characters"
                }
              })}
              type="text"
              placeholder="Mobile Recharge"
              className={inputClass(errors.title)}
            />
            {errors.title && (
              <p className={errorText}>{errors.title.message}</p>
            )}
          </div>

          {/* Amount */}
          <div>
            <label className={labelClass}>
              Amount (₹)
            </label>
            <input
              {...register("amount", {
                required: "Amount is required",
                min: {
                  value: 1,
                  message: "Amount must be greater than 0"
                }
              })}
              type="number"
              placeholder="260"
              min="0"
              className={inputClass(errors.amount)}
            />
            {errors.amount && (
              <p className={errorText}>{errors.amount.message}</p>
            )}
          </div>

          {/* Category */}
          <div>
            <label className={labelClass}>
              Category
            </label>
            <select
              {...register("category", {
                required: "Please select a category"
              })}
              className={inputClass(errors.category)}
            >
              <option value="">Select Category</option>
              <option value="food">🍔 Food</option>
              <option value="transport">🚗 Transport</option>
              <option value="shopping">🛍️ Shopping</option>
              <option value="entertainment">🎬 Entertainment</option>
              <option value="health">💊 Health</option>
              <option value="other">📦 Other</option>
            </select>
            {errors.category && (
              <p className={errorText}>{errors.category.message}</p>
            )}
          </div>

          {/* Date */}
          <div>
            <label className={labelClass}>
              Date
            </label>
            <input
              {...register("date", {
                required: "Date is required"
              })}
              type="date"
              className={inputClass(errors.date)}
            />
            {errors.date && (
              <p className={errorText}>{errors.date.message}</p>
            )}
          </div>

          {/* Notes */}
          <div>
            <label className={labelClass}>
              Notes
              <span className="text-gray-400 font-normal ml-1">
                (optional)
              </span>
            </label>
            <textarea
              {...register("notes")}
              placeholder="Any additional details..."
              rows={3}
              className={`${inputClass(false)} resize-none`}
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting || addExpenseMutation.isPending}
            className="w-full py-3 bg-blue-600 text-white
                       rounded-lg text-base font-medium
                       hover:bg-blue-700 transition-colors
                       disabled:bg-gray-400
                       disabled:cursor-not-allowed
                       cursor-pointer border-none mt-2"
          >
            {isSubmitting || addExpenseMutation.isPending
              ? "Adding..."
              : "Add Expense"}
          </button>

        </form>
      </div>
    </div>
  )
}

export default AddExpense
