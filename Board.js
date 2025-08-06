import React from 'react';

import Stage from './Stage';

const Board = ({ stagesNames, stagesTasks, selectedTask, onSelectTask }) => {
  return (
    <div>
      <h1>Kanban board</h1>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        {stagesNames.map((name, idx) => (
          <Stage
            key={idx}
            name={name}
            stageId={idx}
            tasks={stagesTasks[idx]}
            selectedTask={selectedTask}
            onSelectTask={onSelectTask}
          />
        ))}
      </div>
    </div>
  );
}

export default Board;
