import React,{useState,useEffect} from 'react'
import Layout from '../../components/Layout/Layout'
import UserMenu from '../../components/Layout/UserMenu'
import { useAuth } from '../../context/auth'
import axios from 'axios'
import toast from 'react-hot-toast'

const Profile = () => {
  //context
  const [auth,setAuth ]= useAuth()

  //state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");


    //form function
    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
       const { data } = await axios.put("/api/v1/auth/profile", {
        name,
        email,
        password,
        phone,
        address,
      });
        if(data?.error){
          toast.error(data?.error)
        }else{
          setAuth({...auth,user:data?.updatedUser})
          let ls=localStorage.getItem("auth")
          ls = JSON.parse(ls)
          ls.user = data.updatedUser
          localStorage.setItem("auth",JSON.stringify(ls))
          toast.success("profile updated successfully")
        }
      } catch (error) {
        console.log(error);
        toast.error("Something went wrong");
      }
  };

  //get user  data
  useEffect (()=>{
    const {name,email,phone,address}=auth?.user
    setName(name)
    setEmail(email)
    setAddress(address)
    setPhone(phone)
  },[auth?.user])
  return (
    <Layout title={"your Profile Ecommerce-App"}>
      <div className="container-fluid m-3 p-3">
        <div className="row">
            <div className="col-md-3">
                <UserMenu/>
            </div>
            <div className="col-md-9">
              <div
                  className="d-flex justify-content-center align-items-center min-vh-100"
                  style={{ backgroundImage: "linear-gradient(to right, #6d9ee7, #e1a370)" }}
                >
                  <div className="container">
                    <div className="row justify-content-center">
                      <div className="col-md-5">
                        <div className="card shadow p-4 rounded-4 bg-white">
                          <h3 className="text-center mb-4 text-primary">UPDATE PROGILE</h3>
                          <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                              <label htmlFor="name" className="form-label">Full Name</label>
                              <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="form-control"
                                id="name"
                                placeholder="Enter your full name"
                               
                              />
                            </div>

                            <div className="mb-3">
                              <label htmlFor="email" className="form-label">Email Address</label>
                              <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="form-control"
                                id="email"
                                placeholder="Enter your email"
                               
                                disabled
                              />
                            </div>

                            <div className="mb-3">
                              <label htmlFor="password" className="form-label">Password</label>
                              <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="form-control"
                                id="password"
                                placeholder="Enter your password"
                               
                              />
                            </div>

                            <div className="mb-3">
                              <label htmlFor="phone" className="form-label">Phone Number</label>
                              <input
                                type="tel"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className="form-control"
                                id="phone"
                                placeholder="Enter your phone number"
                               
                              />
                            </div>

                            <div className="mb-3">
                              <label htmlFor="address" className="form-label">Address</label>
                              <textarea
                                className="form-control"
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                                id="address"
                                rows="2"
                                placeholder="Enter your address"
                               
                              ></textarea>
                            </div>


                            <button type="submit" className="btn btn-success w-100">
                              UPDATE
                            </button>
                          </form>

                          <div className="text-center mt-3">
                            <small>
                              Already have an account? <a href="/login">Login here</a>
                            </small>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
            </div>
        </div>
      </div>
    </Layout>
  )
}

export default Profile
