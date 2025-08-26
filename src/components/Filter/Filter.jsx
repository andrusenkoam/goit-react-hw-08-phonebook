import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { nanoid } from 'nanoid';
import { selectFilter } from '../../redux/selectors';
import { setFilter } from '../../redux/filterSlice';
import { FilterWraper } from './Filter.styled';

export const Filter = () => {
  const filterValue = useSelector(selectFilter);
  const dispatch = useDispatch();
  const filterInputId = nanoid();

  return (
    <FilterWraper>
      <label htmlFor={filterInputId}>Find contacts by name</label>
      <input
        type="text"
        value={filterValue}
        onChange={e => dispatch(setFilter(e.target.value))}
        id={filterInputId}
      />
    </FilterWraper>
  );
};
