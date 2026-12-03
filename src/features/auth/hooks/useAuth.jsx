import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate} from "react-router"
import {useDispatch} from "react-redux"
import { loginEmployee } from "../state/auth/authAction";

export let useAuth = () => {
  let navigate = useNavigate();
  let dispatch = useDispatch();
  let { register, handleSubmit, formState:{errors} } = useForm();

  const onRegisterSubmit = (data)=>{
    console.log(data);
  }

  const onLoginSubmit=(data)=>{
    console.log(data);
    dispatch(loginEmployee(data))
  }
  return {
    register,handleSubmit,errors,
    navigate,dispatch,
    onRegisterSubmit,
    onLoginSubmit
  };
};

