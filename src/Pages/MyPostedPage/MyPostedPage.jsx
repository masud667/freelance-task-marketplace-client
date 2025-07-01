import React, { use } from 'react';
import Header from '../../Components/Header/Header';
import MyPostedTasks from './MyPostedTasks';
import { useLoaderData } from 'react-router';
import { AuthContext } from '../../Provider/AuthContext';

const MyPostedPage = () => {
  const myTaskData = useLoaderData();
  const { user } = use(AuthContext);

  // Suppose, tasks have "userEmail" field
  const myTasks = myTaskData.filter(task => task.userEmail === user?.email);

  // console.log("My Tasks: ", myTasks);

  return (
    <div>
      <Header />
      <MyPostedTasks myTasks={myTasks} />
    </div>
  );
};


export default MyPostedPage;