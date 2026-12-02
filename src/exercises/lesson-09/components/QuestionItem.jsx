import { useContext, useState } from 'react';
import { SurveyContext } from '../SurveyContext';
import { QUESTION_TYPES } from '../surveyReducer';
import styles from '../StudentWork.module.css';

// Question Item Component - Students will add Edit/Delete functionality here
export function QuestionItem({ question }) {
  //HINT: use these with controlled form
  const [workingText, setWorkingText] = useState(question.question);
  const [editingOptionIndex, setEditingOptionIndex] = useState(-1);
  const [editingOptionText, setEditingOptionText] = useState('');
  const [optionDraft, setOptionDraft] = useState('');
  const { state, dispatch } = useContext(SurveyContext);
  console.log({ state });

  // Helper function to convert type to title case
  const formatQuestionType = (type) => {
    return type
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join('-');
  };

  // TODO: Students will add edit functionality here
  const handleEdit = async () => {
    dispatch({
      type: 'SET_EDITING_QUESTION',
      payload: {
        questionId: question.id,
      },
    });
  };
  const handleEditCancel = async () => {
    dispatch({
      type: 'SET_EDITING_QUESTION',
      payload: {
        questionId: null,
      },
    });
  };

  // TODO: Students will add save functionality here
  const handleSave = () => {
    console.log('TODO: Implement save functionality');
    // Hint: Use UPDATE_QUESTION_TEXT action with workingText
    dispatch({
      type: 'UPDATE_QUESTION_TEXT',
      payload: {
        questionId: question.id,
        newText: workingText,
      },
    });
  };

  // TODO: Students will add delete functionality here
  const handleDelete = async () => {
    // Hint: Show confirmation dialog, then use DELETE_QUESTION action
    if (
      !window.confirm(`Are you sure you want to delete "${question.question}"?`)
    )
      return;
    dispatch({
      type: 'DELETE_QUESTION',
      payload: {
        id: question.id,
      },
    });
  };
  const handleAddOption = () => {
    dispatch({
      type: 'ADD_OPTION_TO_QUESTION',
      payload: {
        questionId: question.id,
        optionText: editingOptionText,
      },
    });
    setEditingOptionText('');
  };
  const handleOptionEdit = (index, option) => {
    setEditingOptionIndex(index);
    setOptionDraft(option);
  };

  const handleOptionEditCancel = () => {
    setEditingOptionIndex(-1);
  };

  const handleOptionEditSave = () => {
    dispatch({
      type: 'UPDATE_OPTION_TEXT',
      payload: {
        questionId: question.id,
        optionIndex: editingOptionIndex,
        newText: optionDraft,
      },
    });
    setEditingOptionIndex(-1);
  };

  const handleOptionDelete = async (index) => {
    if (!window.confirm('Remove option from question?')) return;

    dispatch({
      type: 'DELETE_OPTION_FROM_QUESTION',
      payload: {
        questionId: question.id,
        optionIndex: index,
      },
    });
  };
  return (
    <div className={styles['question-item']}>
      <div className={styles['question-header']}>
        <span className={styles['question-type']}>
          Question Type: {formatQuestionType(question.type)}
        </span>
        <div className={styles['question-actions']}>
          {/* TODO: Students add Edit and Delete buttons here */}
          {state?.ui?.editingQuestionId === question.id ? (
            <>
              <button className={styles['save-btn']} onClick={handleSave}>
                Save
              </button>
              <button className={styles['edit-btn']} onClick={handleEditCancel}>
                Cancel
              </button>
            </>
          ) : (
            <>
              <button className={styles['edit-btn']} onClick={handleEdit}>
                Edit
              </button>
              <button className={styles['delete-btn']} onClick={handleDelete}>
                Delete
              </button>
            </>
          )}
        </div>
      </div>

      {/* TODO: Students will add conditional controlled form to edit question here */}
      <div className={styles['question-content']}>
        {state?.ui?.editingQuestionId === question.id ? (
          <label htmlFor={`question_${question.id}`}>
            Question
            <input
              className={styles['question-input']}
              type="text"
              value={workingText}
              onChange={(e) => setWorkingText(e.target.value)}
              id={`question_${question.id}`}
            />
          </label>
        ) : (
          <h3>{question.question}</h3>
        )}
      </div>

      {question.type === QUESTION_TYPES.MULTIPLE_CHOICE && (
        <div className={styles['options-section']}>
          <h4>Answer Options:</h4>
          <ul>
            {question.options.map((option, index) => {
              const isEditingQuestion =
                state?.ui?.editingQuestionId === question.id;
              const isEditingThisOption =
                isEditingQuestion && editingOptionIndex === index;

              return (
                <li key={index} className={styles['option-item']}>
                  {isEditingThisOption ? (
                    // State 3: question + this option in edit mode
                    <>
                      <input
                        type="text"
                        className={styles['option-edit-input']}
                        value={optionDraft}
                        onChange={(e) => setOptionDraft(e.target.value)}
                      />
                      <div className={styles['option-actions']}>
                        <button
                          className={styles['option-edit-btn']}
                          onClick={handleOptionEditSave}
                        >
                          Save
                        </button>
                        <button
                          className={styles['option-delete-btn']}
                          onClick={handleOptionEditCancel}
                        >
                          Cancel
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <span className={styles['option-text']}>{option}</span>
                      {/* State 2: question in edit mode, option not */}
                      {isEditingQuestion && (
                        <div className={styles['option-actions']}>
                          <button
                            className={styles['option-edit-btn']}
                            onClick={() => handleOptionEdit(index, option)}
                          >
                            Edit
                          </button>
                          <button
                            className={styles['option-delete-btn']}
                            disabled={question.options.length <= 2}
                            onClick={() => handleOptionDelete(index)}
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </>
                  )}
                </li>
              );
            })}
            {state?.ui?.editingQuestionId === question.id && (
              <div className={styles['add-option']}>
                <input
                  type="text"
                  value={editingOptionText}
                  placeholder="Option text"
                  onChange={(e) => setEditingOptionText(e.target.value)}
                />
                <button
                  onClick={handleAddOption}
                  disabled={editingOptionText?.length === 0}
                >
                  + Add Option
                </button>
              </div>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
