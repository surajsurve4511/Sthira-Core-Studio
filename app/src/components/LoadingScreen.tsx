export default function LoadingScreen() {
  return (
    <div className="flex h-screen w-screen items-center justify-center bg-void">
      <div className="flex flex-col items-center gap-4">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-tinted border-t-accent-lime" />
        <p className="text-sm text-text-secondary">Loading...</p>
      </div>
    </div>
  )
}
