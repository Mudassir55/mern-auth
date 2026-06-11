import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Form, Button, Row, Col } from 'react-bootstrap';
import FormContainer from '../components/FormContainer';
import { useDispatch, useSelector } from 'react-redux';
import { useLoginMutation } from '../slices/usersApiSlice';
import { setCredentials } from '../slices/authSlice';
import { toast } from 'react-toastify';
import Loader from '../components/Loader';

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [login, { isLoading }] = useLoginMutation();

  const { userInfo } = useSelector((state) => state.auth);

  useEffect(() => {
    if (userInfo) {
      navigate('/');
    }
  }, [navigate, userInfo]);

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password) {
      toast.error('Please enter your email and password');
      return;
    }

    try {
      const res = await login({ email: email.trim(), password }).unwrap();
      dispatch(setCredentials({ ...res }));
      navigate('/');
    } catch (err) {
      toast.error(
        err?.data?.message ||
          err?.error ||
          'Unable to reach the server. Check that MongoDB and the API are running.'
      );
    }
  };

  return (
    <FormContainer>
      <div className='form-heading'>
        <span className='form-eyebrow'>Welcome back</span>
        <h1>Sign in to your account</h1>
        <p>Enter your details to continue to your secure dashboard.</p>
      </div>

      <Form onSubmit={submitHandler} className='auth-form'>
        <Form.Group className='my-2' controlId='email'>
          <Form.Label>Email Address</Form.Label>
          <Form.Control
            type='email'
            placeholder='Enter email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          ></Form.Control>
        </Form.Group>

        <Form.Group className='my-2' controlId='password'>
          <Form.Label>Password</Form.Label>
          <Form.Control
            type='password'
            placeholder='Enter password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          ></Form.Control>
        </Form.Group>

        <Button
          disabled={isLoading}
          type='submit'
          variant='primary'
          className='form-submit'
        >
          {isLoading ? 'Signing in...' : 'Sign in'}
        </Button>
      </Form>

      {isLoading && <Loader />}

      <Row className='form-footer'>
        <Col>
          New here? <Link to='/register'>Create an account</Link>
        </Col>
      </Row>
    </FormContainer>
  );
};

export default LoginScreen;
