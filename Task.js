import React from 'react';

const taskNameToId = name => {
  return `task-${name.split(' ').join('-')}`;
}

const Task = ({ name, isSelected, onClick }) => {
  return (
    <div
      data-testid={taskNameToId(name)}
      onClick={onClick}
      style={{
        border: isSelected ? '2px solid #007bff' : '1px solid #ccc',
        borderRadius: 4,
        padding: 12,
        margin: '8px 0',
        background: isSelected ? '#e6f2fb' : '#fff',
        cursor: 'pointer',
        textAlign: 'center',
        userSelect: 'none'
      }}
    >
      {name}
    </div>
  );
}

export default Task;
