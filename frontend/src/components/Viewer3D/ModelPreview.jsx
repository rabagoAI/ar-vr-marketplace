import ThreeViewer from './ThreeViewer'

export default function ModelPreview({ modelUrl, title }) {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="relative bg-gray-100">
        <ThreeViewer modelUrl={modelUrl} />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-900">{title}</h3>
      </div>
    </div>
  )
}