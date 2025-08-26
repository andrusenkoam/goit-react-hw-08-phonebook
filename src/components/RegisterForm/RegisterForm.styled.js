import styled from 'styled-components';
import { Form, Field } from 'formik';

export const AddRegisterForm = styled(Form)`
  & button {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-right: auto;
    margin-left: auto;
    padding: 8px;
    border: 1px solid rgb(5, 95, 8);
    border-radius: 4px;
    background-color: transparent;
    color: rgb(5, 95, 8);
    font-size: 15px;
    cursor: pointer;
    transition: border-color 250ms ease, background-color 250ms ease,
      color 250ms ease;

    &:hover,
    &:focus {
      border-color: transparent;
      background-color: #abe0bc;
      color: white;
    }
  }
`;

export const FormWraper = styled.div`
  margin-bottom: 20px;

  & div {
    width: 80%;
    margin-right: auto;
    margin-left: auto;
  }

  & div:not(:first-child) {
    margin-top: 16px;
  }

  & label {
    display: block;
    padding-left: 10px;
    padding-bottom: 2px;
    color: rgb(5, 95, 8);
  }
`;

export const Input = styled(Field)`
  display: block;
  width: 100%;
  height: 20px;
  padding: 6px;
  border-color: transparent;
  border-radius: 4px;
  background-color: #edfff1;
  color: rgb(5, 95, 8);
  font-size: 14px;
`;
