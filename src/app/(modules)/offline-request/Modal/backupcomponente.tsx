        // <Dialog open={open} onOpenChange={onClose}>
        //     <DialogContent className="max-w-[90vw] sm:max-w-[1200px] w-full h-auto max-h-[90vh] flex flex-col">
        //         <DialogHeader>
        //             <DialogTitle>  {mode === "edit" ? "Edit Order" : "Add Order"}</DialogTitle>
        //             <DialogDescription>
        //                 {mode === "edit" ? "Update the order details below." : "Fill in the order details below."}
        //             </DialogDescription>
        //         </DialogHeader>

        //         {/* Scrollable content */}
        //         <div className="flex-1 overflow-y-auto pr-2">
        //             {/* Company Details */}
        //             <div className="grid gap-6 py-4">

        //                 {/* Billing Contact */}
        //                 {/* <h3 className="font-semibold">Order Details</h3> */}

        //                 <div className="flex gap-6">
        //                     <div className="w-full max-w-sm">
        //                         <Label className="mb-1">Product</Label>
        //                         <Select
        //                             value={formData.productId?.toString() || ""}
        //                             onValueChange={(val) => handleChange("productId", Number(val))}
        //                         >
        //                             <SelectTrigger>
        //                                 <SelectValue placeholder="Select product" />
        //                             </SelectTrigger>
        //                             <SelectContent>
        //                                 {products.map((prod) => (
        //                                     <SelectItem key={prod.productId} value={prod.productId.toString()}>
        //                                         {prod.name}
        //                                     </SelectItem>
        //                                 ))}
        //                             </SelectContent>
        //                         </Select>
        //                     </div>

        //                     <div className="w-full max-w-sm">
        //                         <Label className="mb-1">Organization</Label>
        //                         <Select
        //                             value={formData.organizationId?.toString() || ""}
        //                             onValueChange={(val) => handleChange("organizationId", Number(val))}
        //                         >
        //                             <SelectTrigger>
        //                                 <SelectValue placeholder="Select organization" />
        //                             </SelectTrigger>
        //                             <SelectContent>
        //                                 {orgs.map((org) => (
        //                                     <SelectItem key={org.id} value={org.id.toString()}>
        //                                         {org.name}
        //                                     </SelectItem>
        //                                 ))}
        //                             </SelectContent>
        //                         </Select>
        //                     </div>

        //                     <div className="w-full max-w-sm">
        //                         <Label className="mb-1">Plan</Label>
        //                         {/* Plan Select */}
        //                         {/* <Select
        //                             value={formData.planId?.toString() || ""}
        //                             onValueChange={(val) => handlePlanChange(Number(val))}
        //                         >
        //                             <SelectTrigger>
        //                                 <SelectValue placeholder="Select plan" />
        //                             </SelectTrigger>
        //                             <SelectContent>
        //                                 {plans.map((p) => (
        //                                     <SelectItem key={p.id} value={p.id.toString()}>
        //                                         {p.name}
        //                                     </SelectItem>
        //                                 ))}
        //                             </SelectContent>
        //                         </Select> */}
        //                         <Select
        //                             value={formData.planId?.toString() || ""}
        //                             onValueChange={(val) => handlePlanChange(Number(val))}
        //                         >
        //                             <SelectTrigger>
        //                                 <SelectValue placeholder="Select plan" />
        //                             </SelectTrigger>
        //                             <SelectContent>
        //                                 {plans.map((p) => (
        //                                     <SelectItem key={p.id} value={p.id.toString()}>
        //                                         {p.name}
        //                                     </SelectItem>
        //                                 ))}
        //                             </SelectContent>
        //                         </Select>


        //                     </div>

        //                     {/* Billing Cycle Dropdown */}
        //                     <div className="w-full max-w-sm">
        //                         <Label className="mb-1">Billing Cycle</Label>
        //                         {/* Billing Cycle Select */}
        //                         {billingCycles.length > 0 && (
        //                             <Select
        //                                 value={formData.billingCycle || ""}
        //                                 onValueChange={(val) => handleCycleChange(val)}
        //                             >
        //                                 <SelectTrigger>
        //                                     <SelectValue placeholder="Select billing cycle" />
        //                                 </SelectTrigger>
        //                                 <SelectContent>
        //                                     {billingCycles.map((c: any) => (
        //                                         <SelectItem key={c.billing_id} value={c.billing_cycle}>
        //                                             {c.billing_cycle} {/* 👈 use billing_cycle here */}
        //                                         </SelectItem>
        //                                     ))}
        //                                 </SelectContent>
        //                             </Select>
        //                         )}
        //                     </div>

        //                     {/* Start Date */}
        //                     <div className="w-full max-w-sm">
        //                         <Label className="pb-2">Start Date</Label>
        //                         <Input
        //                             type="date"
        //                             value={formData.startDate || ""}
        //                             onChange={(e) => handleStartDateChange(e.target.value)}
        //                             className="col-span-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
        //                         />
        //                     </div>

        //                     {/* End Date (auto-filled) */}
        //                     <div className="w-full max-w-sm">
        //                         <Label className="pb-2">End Date</Label>
        //                         <Input
        //                             type="date"
        //                             value={formData.endDate || ""}
        //                             readOnly
        //                             className="col-span-3 border border-gray-300 rounded-md bg-gray-100"
        //                         />
        //                     </div>
        //                     <div className="w-full max-w-sm">
        //                         <Label className="pb-2">Price</Label>
        //                         <Input
        //                             type="number"
        //                             value={formData.price || ""}
        //                             // readOnly
        //                             onChange={(e) => handleChange("price", Number(e.target.value))}
        //                             className="border border-gray-300 rounded-md"
        //                             placeholder="Enter Price "
        //                         />
        //                     </div>
        //                 </div>

        //                 <div className="flex gap-6 mt-4">
        //                     {/* Auto Renewal */}
        //                     <div className="w-full max-w-sm">
        //                         <Label className="mb-1">Auto Renewal</Label>
        //                         <Select
        //                             value={formData.autoRenewal?.toString() || "false"}
        //                             onValueChange={(val) => handleChange("autoRenewal", val === "true")}
        //                         >
        //                             <SelectTrigger>
        //                                 <SelectValue placeholder="Select option" />
        //                             </SelectTrigger>
        //                             <SelectContent>
        //                                 <SelectItem value="true">Yes</SelectItem>
        //                                 <SelectItem value="false">No</SelectItem>
        //                             </SelectContent>
        //                         </Select>
        //                     </div>

        //                     {/* Trial Period */}
        //                     <div className="w-full max-w-sm">
        //                         <Label className="mb-1">Trial Period</Label>
        //                         <Select
        //                             value={formData.isTrialPeriod?.toString() || "false"}
        //                             onValueChange={(val) => handleChange("isTrialPeriod", val === "true")}
        //                         >
        //                             <SelectTrigger>
        //                                 <SelectValue placeholder="Select option" />
        //                             </SelectTrigger>
        //                             <SelectContent>
        //                                 <SelectItem value="true">Yes</SelectItem>
        //                                 <SelectItem value="false">No</SelectItem>
        //                             </SelectContent>
        //                         </Select>
        //                     </div>
        //                     <div className="w-full max-w-sm">
        //                         <Label className="mb-1">Payment Method</Label>
        //                         <Select
        //                             value={formData.paymentMethodId?.toString() || ""}
        //                             onValueChange={(val) => handleChange("paymentMethodId", Number(val))}
        //                         >
        //                             <SelectTrigger>
        //                                 <SelectValue placeholder="Select payment method" />
        //                             </SelectTrigger>
        //                             <SelectContent>
        //                                 {paymentMethods.map((method) => (
        //                                     <SelectItem key={method.id} value={method.id.toString()}>
        //                                         {method.name}
        //                                     </SelectItem>
        //                                 ))}
        //                             </SelectContent>
        //                         </Select>
        //                     </div>
        //                     <div className="w-full max-w-sm">
        //                         <Label className="pb-2">Payment Term</Label>
        //                         <Input
        //                             type="text"
        //                             value={formData.paymentTerm || ""}
        //                             // readOnly
        //                             onChange={(e) => handleChange("paymentTerm", Number(e.target.value))}
        //                             className="border border-gray-300 rounded-md"
        //                             placeholder="Enter Payment Term "
        //                         />
        //                     </div>
        //                     <div className="w-full max-w-sm">
        //                         <Label className="pb-2">Customer PO</Label>
        //                         <Input
        //                             type="text"
        //                             value={formData.customerPO || ""}
        //                             // readOnly
        //                             onChange={(e) => handleChange("customerPO", Number(e.target.value))}
        //                             className="border border-gray-300 rounded-md"
        //                             placeholder="Enter Customer PO "
        //                         />
        //                     </div>
        //                     <div className="w-full max-w-sm">
        //                         <Label className="pb-2">Payment Status</Label>
        //                         <Select
        //                             value={formData.paymentStatus || "pending"}
        //                             onValueChange={(val) => handleChange("paymentStatus", val as "pending" | "completed" | "failed")}
        //                         >
        //                             <SelectTrigger>
        //                                 <SelectValue placeholder="Select Payment Status" />
        //                             </SelectTrigger>
        //                             <SelectContent>
        //                                 <SelectItem value="pending">Pending</SelectItem>
        //                                 <SelectItem value="completed">Completed</SelectItem>
        //                                 <SelectItem value="failed">Failed</SelectItem>
        //                             </SelectContent>
        //                         </Select>
        //                     </div>


        //                 </div>
        //                 <div className="flex gap-6 mt-4">
        //                     {/* Auto Renewal */}
        //                     <div className="w-full max-w-sm">
        //                         <Label className="pb-2">Order Placed By</Label>
        //                         <Input
        //                             type="text"
        //                             value={formData.orderPlacedBy || ""}
        //                             onChange={(e) => handleChange("orderPlacedBy", e.target.value)} // <-- remove Number()
        //                             className="border border-gray-300 rounded-md"
        //                             placeholder="Enter Full Name"
        //                         />


        //                     </div>
        //                 </div>

        //             </div>
        //         </div>

        //         {/* Footer stays fixed at bottom */}
        //         <DialogFooter>
        //             <Button variant="outline" onClick={onClose}>
        //                 Cancel
        //             </Button>
        //             <Button onClick={handleSave} disabled={loading}>
        //                 {loading ? "Saving..." : mode === "edit" ? "Update Customer" : "Save Customer"}
        //             </Button>
        //         </DialogFooter>
        //     </DialogContent>
        // </Dialog>