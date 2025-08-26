import React from 'react';
import { useDispatch } from 'react-redux';
import { Formik } from 'formik';
import { object, string } from 'yup';
import { nanoid } from 'nanoid';
import { LoginFormError } from './LoginFormError/LoginFormError';
import { logIn } from '../../redux/operations';
import { AddRegisterForm, FormWraper, Input } from './LoginForm.styled';

const emailInputId = nanoid();
const passwordInputId = nanoid();

const initialValues = {
  email: '',
  password: '',
};

const loginShema = object({
  email: string(),
  password: string(),
});

export const LoginForm = () => {
  const dispatch = useDispatch();

  const handleSubmit = (values, { resetForm }) => {
    dispatch(logIn(values));
    resetForm();
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={loginShema}
      onSubmit={handleSubmit}
    >
      <AddRegisterForm>
        <FormWraper>
          <div role="group">
            <label htmlFor={emailInputId}>Email</label>
            <Input
              id={emailInputId}
              type="email"
              name="email"
              placeholder="Enter email"
              required
            />
            <LoginFormError name="email" />
          </div>
          <div role="group">
            <label htmlFor={passwordInputId}>Password</label>
            <Input
              id={passwordInputId}
              type="password"
              name="password"
              placeholder="Enter password"
              required
            />
            <LoginFormError name="password" />
          </div>
        </FormWraper>
        <button type="submit">LogIn</button>
      </AddRegisterForm>
    </Formik>
  );
};
