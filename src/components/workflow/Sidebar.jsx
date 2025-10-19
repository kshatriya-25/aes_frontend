// File: src/components/workflow/Sidebar.jsx

export function Sidebar() {

  const onDragStart = (event, nodeType, nodeLabel) => {
    event.dataTransfer.setData('application/reactflow/type', nodeType);
    event.dataTransfer.setData('application/reactflow/label', nodeLabel);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside className="border-r-2 border-gray-200 p-4 text-sm bg-gray-50 w-64 h-full">
      <div className="text-lg font-bold mb-4">Node Types</div>

      <div
        className="bg-white p-3 border-2 border-gray-300 rounded-md cursor-grab text-center mb-4 hover:bg-gray-100"
        onDragStart={(event) => onDragStart(event, 'default', 'Input Node')}
        draggable
      >
        Input Node
      </div>

      <div
        className="bg-white p-3 border-2 border-gray-300 rounded-md cursor-grab text-center mb-4 hover:bg-gray-100"
        onDragStart={(event) => onDragStart(event, 'default', 'Process Node')}
        draggable
      >
        Process Node
      </div>

      <div
        className="bg-white p-3 border-2 border-gray-300 rounded-md cursor-grab text-center mb-4 hover:bg-gray-100"
        onDragStart={(event) => onDragStart(event, 'output', 'Output Node')}
        draggable
      >
        Output Node
      </div>
    </aside>
  );
}