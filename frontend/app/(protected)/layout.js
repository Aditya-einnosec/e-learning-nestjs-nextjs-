export default function ProtectedPageLayout({ children }) {
  return (
    <>
      <main>
        <div className="mt-16 ml-4">{children}</div>
      </main>
    </>
  )
}
