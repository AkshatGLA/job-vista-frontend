import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

const jobSlice = createSlice({
  name: "jobs",
  initialState: {
    jobs: [],
    loading: false,
    error: null,
    message: null,
    singleJob: {},
    myJobs: [],
  },
  reducers: {
    requestForAllJobs(state) {
      state.loading = true;
      state.error = null;
    },
    successForAllJobs(state, action) {
      state.loading = false;
      state.jobs = action.payload;
    },
    failureForAllJobs(state, action) {
      state.loading = false;
      state.error = action.payload;
    },

    requestForSingleJob(state) {
      state.loading = true;
      state.error = null;
      state.message = null;
    },
    successForSingleJob(state, action) {
      state.loading = false;
      state.singleJob = action.payload;
    },
    failureForSingleJob(state, action) {
      state.loading = false;
      state.error = action.payload;
    },

    requestForPostJob(state) {
      state.loading = true;
      state.error = null;
      state.message = null;
    },
    successForPostJob(state, action) {
      state.loading = false;
      state.message = action.payload;
    },
    failureForPostJob(state, action) {
      state.loading = false;
      state.error = action.payload;
    },

    requestForMyJobs(state) {
      state.loading = true;
      state.error = null;
      state.myJobs = [];
    },
    successForMyJobs(state, action) {
      state.loading = false;
      state.myJobs = action.payload;
    },
    failureForMyJobs(state, action) {
      state.loading = false;
      state.error = action.payload;
    },

    requestForDeleteJob(state) {
      state.loading = true;
      state.error = null;
      state.message = null;
    },
    successForDeleteJob(state, action) {
      state.loading = false;
      state.message = action.payload;
    },
    failureForDeleteJob(state, action) {
      state.loading = false;
      state.error = action.payload;
    },

    clearAllErrors(state) {
      state.error = null;
    },
    resetJobSlice(state) {
      state.loading = false;
      state.error = null;
      state.message = null;
      state.singleJob = {};
    },
  },
});

/* ======================= THUNKS ======================= */

export const fetchJobs =
  (city, niche, searchKeyword = "") =>
  async (dispatch) => {
    dispatch(jobSlice.actions.requestForAllJobs());
    try {
      const params = new URLSearchParams();
      if (searchKeyword) params.append("searchKeyword", searchKeyword);
      if (city) params.append("city", city);
      if (niche) params.append("niche", niche);

      const response = await axios.get(
        `${BASE_URL}${import.meta.env.VITE_JOB_GET_ALL}?${params.toString()}`,
        { withCredentials: true }
      );

      dispatch(jobSlice.actions.successForAllJobs(response.data.jobs));
    } catch (error) {
      dispatch(
        jobSlice.actions.failureForAllJobs(
          error.response?.data?.message || "Something went wrong"
        )
      );
    }
  };

export const fetchSingleJob = (jobId) => async (dispatch) => {
  dispatch(jobSlice.actions.requestForSingleJob());
  try {
    const response = await axios.get(
      `${BASE_URL}${import.meta.env.VITE_JOB_GET_SINGLE}/${jobId}`,
      { withCredentials: true }
    );
    dispatch(jobSlice.actions.successForSingleJob(response.data.job));
  } catch (error) {
    dispatch(
      jobSlice.actions.failureForSingleJob(
        error.response?.data?.message || "Something went wrong"
      )
    );
  }
};

export const postJob = (data) => async (dispatch) => {
  dispatch(jobSlice.actions.requestForPostJob());
  try {
    const response = await axios.post(
      `${BASE_URL}${import.meta.env.VITE_JOB_POST}`,
      data,
      {
        withCredentials: true,
        headers: { "Content-Type": "multipart/form-data" },
      }
    );
    dispatch(jobSlice.actions.successForPostJob(response.data.message));
  } catch (error) {
    dispatch(
      jobSlice.actions.failureForPostJob(
        error.response?.data?.message || "Something went wrong"
      )
    );
  }
};

export const getMyJobs = () => async (dispatch) => {
  dispatch(jobSlice.actions.requestForMyJobs());
  try {
    const response = await axios.get(
      `${BASE_URL}${import.meta.env.VITE_JOB_GET_MY}`,
      { withCredentials: true }
    );
    dispatch(jobSlice.actions.successForMyJobs(response.data.myJobs));
  } catch (error) {
    dispatch(
      jobSlice.actions.failureForMyJobs(
        error.response?.data?.message || "Something went wrong"
      )
    );
  }
};

export const deleteJob = (id) => async (dispatch) => {
  dispatch(jobSlice.actions.requestForDeleteJob());
  try {
    const response = await axios.delete(
      `${BASE_URL}${import.meta.env.VITE_JOB_DELETE}/${id}`,
      { withCredentials: true }
    );
    dispatch(jobSlice.actions.successForDeleteJob(response.data.message));
  } catch (error) {
    dispatch(
      jobSlice.actions.failureForDeleteJob(
        error.response?.data?.message || "Something went wrong"
      )
    );
  }
};

/* ======================= HELPERS ======================= */

export const clearAllJobErrors = () => (dispatch) => {
  dispatch(jobSlice.actions.clearAllErrors());
};

export const resetJobSlice = () => (dispatch) => {
  dispatch(jobSlice.actions.resetJobSlice());
};

export default jobSlice.reducer;
