import { useEffect, useRef, useState } from 'react'

const desktopLayout = {
  width: 680,
  height: 340,
  nodeWidth: 150,
  nodeHeight: 72,
  direction: 'horizontal',
  positions: {
    read: { x: 16, y: 25 },
    software: { x: 16, y: 134 },
    games: { x: 16, y: 243 },
    merge: { x: 276, y: 134 },
    viewer: { x: 518, y: 134 },
  },
}
const compactLayout = {
  width: 400,
  height: 360,
  nodeWidth: 120,
  nodeHeight: 62,
  direction: 'vertical',
  positions: {
    read: { x: 8, y: 22 },
    software: { x: 140, y: 22 },
    games: { x: 272, y: 22 },
    merge: { x: 140, y: 145 },
    viewer: { x: 140, y: 267 },
  },
}

const nodes = [
  {
    id: 'read',
    kind: 'Read',
    label: 'VFX / TD',
    route: '/portfolio?discipline=VFX%20/%20TD',
    script: 'portfolio.filter(discipline="VFX / TD")\nportfolio.read("vfx_projects")',
  },
  {
    id: 'software',
    kind: 'Py',
    label: 'Software',
    route: '/portfolio?discipline=Software',
    script: 'portfolio.filter(discipline="Software")\nportfolio.load("tools_and_pipeline")',
  },
  {
    id: 'games',
    kind: 'UE5',
    label: 'Games',
    route: '/portfolio?discipline=Game%20Programming',
    script: 'portfolio.filter(discipline="Game Programming")\nportfolio.load("interactive_work")',
  },
  {
    id: 'merge',
    kind: 'Merge',
    label: 'Portfolio',
    route: '/portfolio',
    inputCount: 3,
    script: 'portfolio.merge(vfx, software, games)\nportfolio.output("selected_work")',
  },
  {
    id: 'viewer',
    kind: 'Viewer',
    label: 'Demo_Reel',
    route: '/demo-reel',
    inputCount: 1,
    script: 'nuke.connectViewer(0, nuke.toNode("Demo_Reel"))\nportfolio.viewer = "Demo_Reel"',
  },
]

const connections = [
  { from: 'read', to: 'merge', input: 0 },
  { from: 'software', to: 'merge', input: 1 },
  { from: 'games', to: 'merge', input: 2 },
  { from: 'merge', to: 'viewer', input: 0 },
]

function isCompactViewport() {
  return window.matchMedia('(max-width: 600px)').matches
}

function getOutputPosition(position, layout) {
  if (layout.direction === 'vertical') {
    return { x: position.x + layout.nodeWidth / 2, y: position.y + layout.nodeHeight }
  }

  return { x: position.x + layout.nodeWidth, y: position.y + layout.nodeHeight / 2 }
}

function getInputPosition(position, inputCount, inputIndex, layout) {
  if (layout.direction === 'vertical') {
    const spacing = 44
    const offset = (inputIndex - (inputCount - 1) / 2) * spacing
    return { x: position.x + layout.nodeWidth / 2 + offset, y: position.y }
  }

  const spacing = 18
  const offset = (inputIndex - (inputCount - 1) / 2) * spacing
  return { x: position.x, y: position.y + layout.nodeHeight / 2 + offset }
}

function getPath(start, end, layout) {
  if (layout.direction === 'vertical') {
    const controlOffset = Math.max(28, (end.y - start.y) * .5)
    return `M ${start.x} ${start.y} C ${start.x} ${start.y + controlOffset}, ${end.x} ${end.y - controlOffset}, ${end.x} ${end.y}`
  }

  const controlOffset = Math.max(34, (end.x - start.x) * .48)
  return `M ${start.x} ${start.y} C ${start.x + controlOffset} ${start.y}, ${end.x - controlOffset} ${end.y}, ${end.x} ${end.y}`
}

function getNodeStyle(position, layout) {
  return {
    left: `${(position.x / layout.width) * 100}%`,
    top: `${(position.y / layout.height) * 100}%`,
    width: `${(layout.nodeWidth / layout.width) * 100}%`,
    height: `${(layout.nodeHeight / layout.height) * 100}%`,
  }
}

function getInputPortStyle(node, index, layout) {
  if (layout.direction === 'vertical') {
    return { left: `${((index + 1) / (node.inputCount + 1)) * 100}%`, top: '-4px' }
  }

  return { top: `${((index + 1) / (node.inputCount + 1)) * 100}%` }
}

export default function HeroNodeGraph() {
  const compactInitially = isCompactViewport()
  const [compact, setCompact] = useState(compactInitially)
  const [positions, setPositions] = useState(() => (compactInitially ? compactLayout.positions : desktopLayout.positions))
  const [selectedId, setSelectedId] = useState('viewer')
  const stageRef = useRef(null)
  const draggingRef = useRef(null)
  const layout = compact ? compactLayout : desktopLayout
  const selectedNode = nodes.find((node) => node.id === selectedId) || nodes[nodes.length - 1]

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 600px)')
    const updateLayout = () => {
      setCompact(mediaQuery.matches)
      setPositions(mediaQuery.matches ? compactLayout.positions : desktopLayout.positions)
      draggingRef.current = null
    }
    mediaQuery.addEventListener('change', updateLayout)
    return () => mediaQuery.removeEventListener('change', updateLayout)
  }, [])

  function handlePointerDown(event, node) {
    if (event.pointerType !== 'mouse') return
    const stage = stageRef.current
    if (!stage) return

    const bounds = stage.getBoundingClientRect()
    const position = positions[node.id]
    const scaleX = layout.width / bounds.width
    const scaleY = layout.height / bounds.height
    draggingRef.current = {
      id: node.id,
      offsetX: (event.clientX - bounds.left) * scaleX - position.x,
      offsetY: (event.clientY - bounds.top) * scaleY - position.y,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function handlePointerMove(event) {
    const drag = draggingRef.current
    const stage = stageRef.current
    if (!drag || !stage) return

    const bounds = stage.getBoundingClientRect()
    const scaleX = layout.width / bounds.width
    const scaleY = layout.height / bounds.height
    const maxX = layout.width - layout.nodeWidth
    const maxY = layout.height - layout.nodeHeight
    const x = Math.min(maxX, Math.max(0, (event.clientX - bounds.left) * scaleX - drag.offsetX))
    const y = Math.min(maxY, Math.max(0, (event.clientY - bounds.top) * scaleY - drag.offsetY))

    setPositions((current) => ({ ...current, [drag.id]: { x, y } }))
  }

  function finishDragging() {
    draggingRef.current = null
  }

  function navigateToSelected() {
    window.location.assign(selectedNode.route)
  }

  return (
    <section className="hero-node-graph" aria-label="Interactive portfolio node graph">
      <header className="node-graph-toolbar">
        <div className="node-graph-title">
          <span className="node-graph-status" aria-hidden="true" />
          <span>Node Graph <span aria-hidden="true">/</span> pipeline.nk</span>
        </div>
        <button className="node-graph-reset" type="button" onClick={() => setPositions(layout.positions)}>Reset Layout</button>
      </header>

      <div className="node-graph-canvas" onPointerMove={handlePointerMove} onPointerUp={finishDragging} onPointerCancel={finishDragging}>
        <div className={`node-graph-stage${compact ? ' is-compact' : ''}`} ref={stageRef}>
          <svg className="node-graph-wires" viewBox={`0 0 ${layout.width} ${layout.height}`} aria-hidden="true">
            {connections.map((connection) => {
              const from = nodes.find((node) => node.id === connection.from)
              const to = nodes.find((node) => node.id === connection.to)
              const start = getOutputPosition(positions[connection.from], layout)
              const end = getInputPosition(positions[connection.to], to.inputCount, connection.input, layout)
              const isHighlighted = selectedId === connection.to
              return (
                <path
                  key={`${connection.from}-${connection.to}-${connection.input}`}
                  className={isHighlighted ? 'node-graph-wire is-highlighted' : 'node-graph-wire'}
                  d={getPath(start, end, layout)}
                  data-source={from.id}
                />
              )
            })}
          </svg>

          {nodes.map((node) => (
            <button
              key={node.id}
              className={`graph-node graph-node-${node.id}${selectedId === node.id ? ' is-selected' : ''}`}
              style={getNodeStyle(positions[node.id], layout)}
              type="button"
              aria-pressed={selectedId === node.id}
              onClick={() => setSelectedId(node.id)}
              onDoubleClick={() => window.location.assign(node.route)}
              onPointerDown={(event) => handlePointerDown(event, node)}
            >
              {Array.from({ length: node.inputCount || 0 }, (_, index) => (
                <span
                  key={`input-${index}`}
                  className="graph-node-port graph-node-port-input"
                  style={getInputPortStyle(node, index, layout)}
                  aria-hidden="true"
                />
              ))}
              <span className="graph-node-heading">
                <span className="graph-node-type">{node.kind}</span>
                <span className="graph-node-indicator" aria-hidden="true" />
              </span>
              <span className="graph-node-label">{node.label}</span>
              <span className="graph-node-port graph-node-port-output" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>

      <div className="node-graph-editor">
        <div className="node-graph-editor-copy">
          <p className="node-graph-editor-label">Python Script Editor</p>
          <pre aria-live="polite"><code>{selectedNode.script}</code></pre>
        </div>
        <button className="node-graph-run" type="button" onClick={navigateToSelected}>Run <span aria-hidden="true">↵</span></button>
      </div>
    </section>
  )
}
