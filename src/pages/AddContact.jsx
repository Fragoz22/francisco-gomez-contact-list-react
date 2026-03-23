import React, { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { createContact, updateContact } from "../services/api";

export const AddContact = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { store, dispatch } = useGlobalReducer();

    const [contact, setContact] = useState({
        name: "",
        email: "",
        phone: "",
        address: ""
    });

    useEffect(() => {
        if (id && store.contacts) {
            const existingContact = store.contacts.find((c) => c.id === parseInt(id));
            if (existingContact) {
                setContact({
                    name: existingContact.name,
                    email: existingContact.email,
                    phone: existingContact.phone,
                    address: existingContact.address
                });
            }
        }
    }, [id, store.contacts]);

    const handleChange = (e) => {
        setContact({ ...contact, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (id) {
                const updated = await updateContact(id, contact);
                dispatch({ type: "edit_contact", payload: updated });
            } else {
                const created = await createContact(contact);
                dispatch({ type: "add_contact", payload: created });
            }
            navigate("/");
        } catch (error) {
            alert("Error saving contact. Please try again.");
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-12 col-md-8">
                    <h1 className="text-center mb-4">{id ? "Update Contact" : "Add a new contact"}</h1>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label fw-bold">Full Name</label>
                            <input
                                type="text"
                                name="name"
                                className="form-control form-control-lg"
                                placeholder="Full Name"
                                value={contact.name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label fw-bold">Email</label>
                            <input
                                type="email"
                                name="email"
                                className="form-control form-control-lg"
                                placeholder="Enter email"
                                value={contact.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label fw-bold">Phone</label>
                            <input
                                type="text"
                                name="phone"
                                className="form-control form-control-lg"
                                placeholder="Enter phone"
                                value={contact.phone}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label fw-bold">Address</label>
                            <input
                                type="text"
                                name="address"
                                className="form-control form-control-lg"
                                placeholder="Enter address"
                                value={contact.address}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="d-grid gap-2">
                            <button type="submit" className="btn btn-primary btn-lg">
                                save
                            </button>
                        </div>
                        <Link to="/" className="mt-3 d-block">
                            or get back to contacts
                        </Link>
                    </form>
                </div>
            </div>
        </div>
    );
};
