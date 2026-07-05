export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-xl">
        W
      </div>

      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Worklance
        </h1>
        <p className="text-xs text-gray-500">
          Freelance Marketplace
        </p>
      </div>
    </div>
  );
}