"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

interface FormDialogContextType {
	open: boolean;
	setOpen: (open: boolean) => void;
	openDialog: () => void;
	closeDialog: () => void;
}

const FormDialogContext = createContext<FormDialogContextType | undefined>(
	undefined
);

interface FormDialogProviderProps {
	children: ReactNode;
}

export function FormDialogProvider({ children }: FormDialogProviderProps) {
	const [open, setOpen] = useState(false);

	const openDialog = () => setOpen(true);
	const closeDialog = () => setOpen(false);

	return (
		<FormDialogContext.Provider
			value={{ open, setOpen, openDialog, closeDialog }}
		>
			{children}
		</FormDialogContext.Provider>
	);
}

export function useFormDialog() {
	const context = useContext(FormDialogContext);
	if (context === undefined) {
		throw new Error("useFormDialog must be used within a FormDialogProvider");
	}
	return context;
}
