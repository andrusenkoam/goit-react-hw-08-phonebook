import React from 'react';
import { useDispatch } from 'react-redux';
import { Formik } from 'formik';
import { object, string } from 'yup';
import { nanoid } from 'nanoid';
import { RegistrationFormError } from './RegistrationFormError/RegistrationFormError';
import { register } from '../../redux/operations';
import { AddRegisterForm, FormWraper, Input } from './RegisterForm.styled';

const nameInputId = nanoid();
const emailInputId = nanoid();
const passwordInputId = nanoid();

const initialValues = {
  name: '',
  email: '',
  password: '',
};

const registerShema = object({
  name: string().min(2).required(),
  email: string(),
  password: string(),
});

export const RegisterForm = () => {
  const dispatch = useDispatch();

  const handleSubmit = (values, { resetForm }) => {
    dispatch(register(values));
    resetForm();
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={registerShema}
      onSubmit={handleSubmit}
    >
      <AddRegisterForm>
        <FormWraper>
          <div role="group">
            <label htmlFor={nameInputId}>Name</label>
            <Input
              id={nameInputId}
              type="text"
              name="name"
              placeholder="Enter name"
              required
            />
            <RegistrationFormError name="name" />
          </div>
          <div role="group">
            <label htmlFor={emailInputId}>Email</label>
            <Input
              id={emailInputId}
              type="email"
              name="email"
              placeholder="Enter email"
              required
            />
            <RegistrationFormError name="email" />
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
            <RegistrationFormError name="password" />
          </div>
        </FormWraper>
        <button type="submit">Registration</button>
      </AddRegisterForm>
    </Formik>
  );
};
