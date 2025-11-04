import * as yup from 'yup';

const contactValidationSchema = yup.object().shape({
  email: yup
    .string()
    .email('enter a valid email')
    .required("email is required"),
  name: yup
    .string()
    .required('name is require'),
  number: yup
    .string()
    .matches(/^\+?[0-9]{9,13}$/, "number should be between 9 - 13 characters")
    .required('Number is required'),
    address:yup.string()
    .required("address is required")
});

export default contactValidationSchema;