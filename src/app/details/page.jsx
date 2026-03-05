export default function DetailsPage({ searchParams }) {
  const version = searchParams?.version

  return (
    <div>
      <p>version: {version}</p>
    </div>
  )
}