import React, { Component } from 'react';

class Controls extends Component {
  render() {
    const {
      newTaskName,
      onInputChange,
      onCreateTask,
      selectedTask,
      onMoveBack,
      onMoveForward,
      onDelete,
      stagesNames
    } = this.props;
    const isTaskSelected = !!selectedTask;
    const selectedStage = isTaskSelected ? selectedTask.stage : null;
    return (
      <div style={{ background: '#e6f2fb', padding: 16, marginBottom: 24 }}>
        <h1>Controls</h1>
        <input
          data-testid="new-task-name-input"
          placeholder="New task name"
          value={newTaskName}
          onChange={onInputChange}
        />
        <button
          data-testid="create-task-btn"
          disabled={!newTaskName.trim()}
          onClick={onCreateTask}
        >
          Create
        </button>
        <input
          data-testid="selected-task-field"
          placeholder="Selected task name"
          value={isTaskSelected ? selectedTask.name : ''}
          readOnly
          style={{ marginLeft: 16 }}
        />
        <button
          data-testid="move-back-btn"
          disabled={!isTaskSelected || selectedStage === 0}
          onClick={onMoveBack}
          style={{ marginLeft: 8 }}
        >
          Move back
        </button>
        <button
          data-testid="move-forward-btn"
          disabled={!isTaskSelected || selectedStage === stagesNames.length - 1}
          onClick={onMoveForward}
          style={{ marginLeft: 8 }}
        >
          Move forward
        </button>
        <button
          data-testid="delete-btn"
          disabled={!isTaskSelected}
          onClick={onDelete}
          style={{ marginLeft: 8 }}
        >
          Delete
        </button>
      </div>
    )
  }
}

export default Controls;
