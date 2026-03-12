// import api from "@/Config/api";

// export const createPayment = async ({planType, jwt}) => {
//     try {
//         const {data} = await api.post(`/api/payments/${planType}`)
//         if(data.payment_link_url){
//             window.location.href=data.payment_link_url;
//         }
//     } catch (error) {
//         console.log("error", error)
//     }
// }

import api from "@/Config/api";

// ✅ Make it a thunk
export const createPayment = ({ planType, jwt }) => async (dispatch) => {
  try {

    const { data } = await api.post(
      `/api/payment/${planType}`,   // ✅ fixed URL
      {},
      {
        headers: {
          Authorization: jwt,       // ✅ send jwt
        },
      }
    );

    if (data.payment_link_url) {
      window.location.href = data.payment_link_url;
    }

  } catch (error) {
    console.log("Payment error:", error);
  }
};