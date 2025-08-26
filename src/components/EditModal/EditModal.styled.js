import styled from 'styled-components';

export const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: rgba(0, 0, 0, 0.8);
  z-index: 1;
`;

export const EditForm = styled.form`
  width: 400px;
  padding: 20px;
  border-radius: 4px;
  background-color: rgba(208, 237, 219);
`;

export const FormTitle = styled.legend`
  text-align: center;
  font-size: 24px;
  color: rgb(5, 95, 8);
`;

export const FormWraper = styled.div`
  margin: 20px 0;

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

  & input {
    display: block;
    width: 100%;
    height: 20px;
    padding: 6px;
    border-color: transparent;
    border-radius: 4px;
    background-color: #edfff1;
    color: rgb(5, 95, 8);
    font-size: 14px;
  }
`;

export const FormBtn = styled.button`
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
`;
