import { useState, useEffect } from "react";
import { db, auth } from "../Database/firebase";
import { doc, getDoc, updateDoc, setDoc } from "firebase/firestore";
import { updateProfile, updateEmail } from "firebase/auth";  // Add this import
import { createClient } from "@supabase/supabase-js";
import { useNavigate } from "react-router-dom";
import { FaUser, FaSave, FaArrowLeft, FaEdit,FaTrash} from "react-icons/fa";
import "../CSS/EditProfile.css";

import Notification from "./Notification";


// Supabase Initialization
const supabase = createClient(
  "https://jqtqwzyxslbfglucpfuf.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpxdHF3enl4c2xiZmdsdWNwZnVmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDE5NDE2NTAsImV4cCI6MjA1NzUxNzY1MH0.Iy_DqQdQ1PESjPFv6hAKoN9P0zOJMRsd4aarGHccGtM"
);

const EditProfile = () => {
  const [userData, setUserData] = useState({ 
    name: "", 
    email: "", 
    phone: "", 
    profilePicture: "" 
  });
  const [newProfilePicture, setNewProfilePicture] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isEditingName, setIsEditingName] = useState(false);
  const [isEditingEmail, setIsEditingEmail] = useState(false);
  const [emailError, setEmailError] = useState("");
  const navigate = useNavigate();
  const user = auth.currentUser;
  const [notification, setNotification] = useState(null);
  const showNotification = (message, type) => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };
  useEffect(() => {
    if (user) {
      const fetchUserData = async () => {
        setIsLoading(true);
        try {
          const userDoc = await getDoc(doc(db, "users", user.uid));
          if (userDoc.exists()) {
            const data = userDoc.data();
            setUserData({
              name: data.name || user.displayName || "",
              email: data.email || user.email || "",
              phone: data.phone || "",
              profilePicture: data.profilePicture || ""
            });
            setPreviewImage(data.profilePicture);
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
        } finally {
          setIsLoading(false);
        }
      };
      fetchUserData();
    }
  }, [user]);

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserData({ ...userData, [name]: value });
    
    if (name === "email") {
      if (!validateEmail(value)) {
        setEmailError("Please enter a valid email address");
      } else {
        setEmailError("");
      }
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setNewProfilePicture(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  
  const handleSave = async () => {
    if (isLoading) return;
    if (emailError) return;
    
    try {
      setIsLoading(true);
      let profilePicURL = userData.profilePicture;
  
      if (newProfilePicture) {
        const filePath = `profile-pictures/${user.uid}/${newProfilePicture.name}`;
        const { data, error } = await supabase.storage
          .from("profile-pictures")
          .upload(filePath, newProfilePicture, { upsert: true });
  
        if (error) throw error;
  
        const { data: urlData } = supabase.storage
          .from("profile-pictures")
          .getPublicUrl(filePath);
  
        profilePicURL = urlData.publicUrl;
      }
  
      const userDocRef = doc(db, "users", user.uid);
      const userDocSnap = await getDoc(userDocRef);
  
      try {
        await updateProfile(auth.currentUser, {
          displayName: userData.name
        });
        
        if (userData.email !== user.email) {
          await updateEmail(auth.currentUser, userData.email);
        }
      } catch (authError) {
        console.error("Error updating auth profile:", authError);
        if (authError.code === 'auth/requires-recent-login') {
          showNotification("Please re-authenticate to change your email", "error");
          navigate("/Login");
          return;
        }
        throw authError;
      }
  
      const updateData = {
        name: userData.name,
        phone: userData.phone,
        profilePicture: profilePicURL,
      };
      
      if (userData.email !== user.email) {
        updateData.email = userData.email;
      }
  
      if (!userDocSnap.exists()) {
        await setDoc(userDocRef, {
          ...updateData,
          role: "client",
        });
      } else {
        await updateDoc(userDocRef, updateData);
      }
  
      showNotification("Profile updated successfully!", "success");
      
      // Delay navigation to allow notification to show
      setTimeout(() => {
        navigate("/Home");
      }, 1500); // 1.5 seconds delay
      
    } catch (error) {
      console.error("Error updating profile:", error);
      showNotification(`Failed to update profile: ${error.message}`, "error");
    } finally {
      setIsLoading(false);
    }
  };
  const handleDeleteProfilePicture = async () => {
    if (!userData.profilePicture) return;
    
    try {
      setIsLoading(true);
      
      // Delete from Supabase storage if it's a Supabase URL
      if (userData.profilePicture.includes('supabase.co')) {
        const filePath = userData.profilePicture.split('profile-pictures/')[1];
        const { error } = await supabase.storage
          .from('profile-pictures')
          .remove([filePath]);
        
        if (error) throw error;
      }

      // Update Firestore
      const userDocRef = doc(db, "users", user.uid);
      await updateDoc(userDocRef, {
        profilePicture: ""
      });

      // Update local state
      setUserData(prev => ({ ...prev, profilePicture: "" }));
      setPreviewImage(null);
      setNewProfilePicture(null);
      
      showNotification("Profile picture removed successfully!", "success");
    } catch (error) {
      console.error("Error deleting profile picture:", error);
      showNotification("Failed to remove profile picture", "error");
    } finally {
      setIsLoading(false);
    }
  };


  if (isLoading && !userData.name) {
    return <div className="loading-container">Loading...</div>;
  }
  

  return (
    <div className="edit-profile-container">
      <button className="back-button" onClick={() => navigate(-1)}>
        <FaArrowLeft /> Back
      </button>
      
      <div className="profile-card">
        <h2 className="profile-title">Edit Profile</h2>
        
        <div className="avatar-upload">
        <div className="avatar-preview">
          {previewImage ? (
            <>
              <img src={previewImage} alt="Profile" className="profile-avatar" />
              {userData.profilePicture && (
                <button 
                  className="delete-profile-picture"
                  onClick={handleDeleteProfilePicture}
                  disabled={isLoading}
                  title="Remove profile picture"
                >
                  <FaTrash />
                </button>
              )}
            </>
          ) : (
            <div className="default-avatar">
              <FaUser size={40} />
            </div>
          )}
        </div>
          
          <div className="upload-controls">
            <label htmlFor="profile-picture" className="upload-button">
              Choose Photo
            </label>
            <input
              id="profile-picture"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="file-input"
            />
            {newProfilePicture && (
              <button 
                className="remove-button" 
                onClick={() => {
                  setNewProfilePicture(null);
                  setPreviewImage(userData.profilePicture);
                }}
              >
                Remove
              </button>
            )}
          </div>
        </div>

        <div className="form-group">
          <div className="input-header">
            <label htmlFor="name">Name</label>
            <button 
              className="edit-toggle"
              onClick={() => setIsEditingName(!isEditingName)}
            >
              <FaEdit />
            </button>
          </div>
          <input
            type="text"
            id="name"
            name="name"
            value={userData.name}
            onChange={handleInputChange}
            readOnly={!isEditingName}
            className={`form-input ${!isEditingName ? 'read-only' : ''}`}
          />
        </div>

        <div className="form-group">
          <div className="input-header">
            <label htmlFor="email">Email</label>
            <button 
              className="edit-toggle"
              onClick={() => setIsEditingEmail(!isEditingEmail)}
            >
              <FaEdit />
            </button>
          </div>
          <input
            type="email"
            id="email"
            name="email"
            value={userData.email}
            onChange={handleInputChange}
            readOnly={!isEditingEmail}
            className={`form-input ${!isEditingEmail ? 'read-only' : ''} ${emailError ? 'error' : ''}`}
          />
          {emailError && <div className="error-message">{emailError}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone Number</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={userData.phone}
            onChange={handleInputChange}
            placeholder="Enter your phone number"
            className="form-input"
          />
        </div>

        <button 
          onClick={handleSave} 
          className="save-button"
          disabled={isLoading || emailError}
        >
          {isLoading ? 'Saving...' : (
            <>
              <FaSave /> Save Changes
            </>
          )}
        </button>
      </div>
      {notification && (
  <Notification
    message={notification.message}
    type={notification.type}
    onClose={() => setNotification(null)}
  />
)}
    </div>
  );
};

export default EditProfile;