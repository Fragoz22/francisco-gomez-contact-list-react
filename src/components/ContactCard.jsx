import React from "react";
import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { deleteContact } from "../services/api";

export const ContactCard = ({ contact }) => {
    const { dispatch } = useGlobalReducer();

    const handleDelete = async () => {
        if (window.confirm(`Are you sure you want to delete ${contact.name}?`)) {
            try {
                await deleteContact(contact.id);
                dispatch({ type: "delete_contact", payload: contact.id });
            } catch (error) {
                alert("Failed to delete contact");
            }
        }
    };

    return (
        <li className="list-group-item p-4">
            <div className="row w-100 align-items-center">
                <div className="col-12 col-sm-6 col-md-3 px-0 text-center">
                    <img
                        src={`https://ui-avatars.com/api/?name=${contact.name}&background=random&size=120`}
                        alt={contact.name}
                        className="rounded-circle mx-auto d-block img-fluid"
                        style={{ width: "120px", height: "120px", objectFit: "cover" }}
                    />
                </div>
                <div className="col-12 col-sm-6 col-md-7 text-center text-sm-start px-3">
                    <label className="name lead fw-bold d-block mb-2">{contact.name}</label>
                    <div className="mb-1">
                        <i className="fas fa-map-marker-alt text-muted me-3"></i>
                        <span className="text-muted">{contact.address}</span>
                    </div>
                    <div className="mb-1">
                        <i className="fas fa-phone text-muted me-3"></i>
                        <span className="text-muted small">{contact.phone}</span>
                    </div>
                    <div className="mb-1">
                        <i className="fas fa-envelope text-muted me-3"></i>
                        <span className="text-muted small">{contact.email}</span>
                    </div>
                </div>
                <div className="col-12 col-md-2 text-end d-flex justify-content-center justify-content-md-end mt-3 mt-md-0">
                    <Link to={`/edit-contact/${contact.id}`} className="btn btn-link link-dark p-0 me-4">
                        <i className="fas fa-pencil-alt"></i>
                    </Link>
                    <button className="btn btn-link link-dark p-0" onClick={handleDelete}>
                        <i className="fas fa-trash-alt"></i>
                    </button>
                </div>
            </div>
        </li>
    );
};
