import React from 'react'

const Address = ({
  address,
  setAddress,
  isLoading,
  setShowAddressPopup,
  saveAddress,
  styles
}) => {
  return (
    <div
      className={styles.popupOverlay}
      onClick={() => setShowAddressPopup(false)}
    >
      <div
        className={styles.popup}
        style={{
          background: "#2e2a39",
          color: "#fff",
          maxHeight: "400px",
          overflowY: "auto",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h3>Add Delivery Address</h3>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            saveAddress();
          }}
          className={styles.addressForm}
        >
          <input
            autoFocus
            type="text"
            placeholder="Street *"
            value={address.street}
            onChange={(e) => setAddress({ ...address, street: e.target.value })}
            className={styles.inputField}
          />
          <input
            type="text"
            placeholder="Landmark"
            value={address.landmark}
            onChange={(e) =>
              setAddress({ ...address, landmark: e.target.value })
            }
            className={styles.inputField}
          />
          <input
            type="text"
            placeholder="City *"
            value={address.city}
            onChange={(e) => setAddress({ ...address, city: e.target.value })}
            className={styles.inputField}
          />
          <input
            type="text"
            placeholder="Pincode *"
            value={address.pincode}
            onChange={(e) =>
              setAddress({ ...address, pincode: e.target.value })
            }
            className={styles.inputField}
            maxLength={6}
          />
          <input
            type="text"
            placeholder="State *"
            value={address.state}
            onChange={(e) => setAddress({ ...address, state: e.target.value })}
            className={styles.inputField}
          />
          <button
            type="submit"
            className={styles.popupButton}
            disabled={isLoading}
          >
            {isLoading ? "Saving..." : "Save Address"}
          </button>
        </form>
      </div>
    </div>
  )
}

export default Address
