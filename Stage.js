import React from 'react';

import Task from './Task';

const Stage = ({ name, stageId, tasks, selectedTask, onSelectTask }) => {
  return (
    <div
      data-testid={`stage-${stageId}`}
      style={{ flex: 1, margin: 8, padding: 8, background: '#f7f7f7', borderRadius: 8 }}
    >
      <h2 style={{ textAlign: 'center' }}>{name}</h2>
      {tasks.map(taskName => (
        <Task
          key={taskName}
          name={taskName}
          isSelected={selectedTask && selectedTask.name === taskName}
          onClick={() => onSelectTask(taskName, stageId)}
        />
      ))}
    </div>
  );
};

export default Stage;
