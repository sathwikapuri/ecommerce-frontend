import {MenuItemTable} from "../../components/MenuItems/MenuItemTable";
import {MenuItemModel} from "../../components/MenuItems/MenuItemModel";
import {
  useGetMenuItemsQuery,useCreateMenuItemMutation,useDeleteMenuItemMutation,useUpdateMenuItemMutation
} from "../../store/api/menuItemApi";
import { useState } from "react";
import {toast} from "react-toastify"
import Swal from "sweetalert2";
export function MenuItemManagement() {
  
const {
    data: menuItems = [],
    isLoading,
    error
  } = useGetMenuItemsQuery();

const [showModal, setShowModal] = useState(false);
const [isSubmitting, setIsSubmitting] = useState(false); 
const [selectedItem, setSelectedItem] = useState(null); 
const [createMenuItem] = useCreateMenuItemMutation();
const [deleteMenuItem] = useDeleteMenuItemMutation();
const [updateMenuItem] = useUpdateMenuItemMutation();
const [formData, setFormData] = useState({
    name: "",
    description: "", 
    category: "",
    price: "",
    specialTag: "",
    image: null
});
 const handleFormSubmit = async (formData) => {
    setIsSubmitting(true);
    try {
      //call api to create

      const formDataToSend = new FormData();
      formDataToSend.append("Name", formData.name);
      formDataToSend.append("Category", formData.category);
      formDataToSend.append("Description", formData.description);
      formDataToSend.append("Price", formData.price);
      formDataToSend.append("SpecialTag", formData.specialTag);
      if (formData.image) {
        formDataToSend.append("File", formData.image);
      }

      if (selectedItem) {
        formDataToSend.append("Id", selectedItem.id);
      }

      let result;
      if (selectedItem) {
        //edit mode
        result = await updateMenuItem({
          id: selectedItem.id,
          formData: formDataToSend,
        });
        if (result.isSuccess !== false) {
          toast.success("Menu item updated successfully!");
          
        } else {
          toast.error("Failed to updated menu item");
        }
      } else {
        result = await createMenuItem(formDataToSend);
        if (result.isSuccess !== false) {
          toast.success("Menu item created successfully!");
          
        } else {
          toast.error("Failed to create menu item");
        }
      }

      setShowModal(false);
      resetForm();
    } catch (error) {
      console.log(error);
    } finally {
      setIsSubmitting(false);
    }
  };

 const handleDeleteMenuItem = async (item) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      await deleteMenuItem(item.id);

      Swal.fire({
        title: "Deleted!",
        text: "Menu Item has been deleted.",
        icon: "success",
      });
    }
  };

const handleInputChange=(e)=>{
    const { name, value,files} = e.target;
    if(name==="image"){
        setFormData((prevData) => ({
            ...prevData,
            [name]: files[0]
        }));
    }
    else{
        setFormData((prevData) => ({
            ...prevData,
            [name]: value
        }));
    }
    console.log("Input Change:", name, value);
};

 const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      specialTag: "",
      category: "",
      price: "",
      image: null,
    });
  };
const handleAddMenuItem = async () => {
    resetForm();
    setSelectedItem(null);
    setShowModal(true);
  };
  const handleEditMenuItem = async (item) => {
    setSelectedItem(item);
    setFormData({
      name: item.name || "",
      description: item.description || "",
      specialTag: item.specialTag || "",
      category: item.category || "",
      price: item.price || "",
      image: null,
    });
    setShowModal(true);
  };

function handleCloseModal() {
    setShowModal(false);
}
    return (
       <div className="container-fluid p-4 mx-3">
      <div className="row mb-4">
        <div className="col">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h2>Menu Item Management</h2>
              <p className="text-muted mb-0">
                Manage your restaurant's menu items
              </p>
            </div>
            <button className="btn btn-primary" onClick={handleAddMenuItem}>
              <i className="bi bi-plus-circle me-2"></i>
              Add Menu Item
            </button>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col">
          <div className="card">
            <div className="card-body"> 
                <MenuItemTable menuItems={menuItems} isLoading={isLoading} error={error}  onDelete={handleDeleteMenuItem} onEdit={handleEditMenuItem}/>
            </div>
          </div>
        </div>
      </div>
      {showModal && <MenuItemModel formData={formData} onSubmit={handleFormSubmit} onClose={handleCloseModal} isSubmitting={isSubmitting} onChange={handleInputChange} isEditing={!!selectedItem}/>}
    </div>
    );
}