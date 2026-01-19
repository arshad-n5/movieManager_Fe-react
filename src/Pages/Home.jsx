import React, { useEffect, useState } from "react";
import { addData, deleteData, editData, getData } from "../Services/allApi";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";

const Home = () => {
  useEffect(() => {
    getMovie();
  }, []);
  const [movieData, setMovieData] = useState([]);
  const [mName, setMName] = useState("");
  const [yor, setYor] = useState("");
  const [dName, setDName] = useState("");
  const [watchStaus, setWatchStatus] = useState("");
  const [poster, setPoster] = useState("");
  const [editId, setEditId] = useState("");
  const [isEdit, setIsEdit] = useState(false);
  const currencies = [
    {
      value: "Watched",
      label: "Watched",
    },
    {
      value: "Not Watched",
      label: "Not Watched",
    },
  ];
  const getMovie = async () => {
    try {
      let apiResponse = await getData();
      if (apiResponse.status == 200) {
        setMovieData(apiResponse.data);
      } else {
        alert("couldnt load data");
      }
    } catch (error) {
      console.log(error);
      alert("error occured while getting data");
    }
  };
  const addMovie = async () => {
    try {
      let reqBody = {
        title: mName,
        yor: yor,
        watchStatus: watchStaus,
        poster: poster,
        director: dName,
      };
      let apiResponse = await addData(reqBody);
      if (apiResponse.status == 201) {
        alert("Movie addes succesfully");
        getMovie();
        setMName("");
        setYor("");
        setDName("");
        setWatchStatus("");
        setPoster("");
      } else {
        alert("error occured while adding");
      }
    } catch (error) {
      console.log(error);
      alert("error occured while adding");
    }
  };
  const deleteMovie = async (id) => {
    try {
      let apiResponse = await deleteData(id);
      if (apiResponse.status == 200) {
        alert("Movie deleted");
        getMovie();
      } else {
        alert("error occured");
      }
    } catch (error) {
      console.log(error);
      alert("error occured while deleting");
    }
  };
  const editMovie = (eachMovie) => {
    setMName(eachMovie.title);
    setYor(eachMovie.yor);
    setDName(eachMovie.director);
    setWatchStatus(eachMovie.watchStatus);
    setPoster(eachMovie.poster);
    setEditId(eachMovie.id);
    setIsEdit(true);
  };
  const editFn = async () => {
    try {
      let reqBody = {
        title: mName,
        yor: yor,
        watchStatus: watchStaus,
        poster: poster,
        director: dName,
      };
      let apiResponse = await editData(editId, reqBody);
      if (apiResponse.status == 200) {
        alert("edited succesfuly");
        getMovie();
        setMName("");
        setYor("");
        setDName("");
        setWatchStatus("");
        setPoster("");
        setIsEdit(false);
      } else {
        alert("error ocuured while editing");
      }
    } catch (error) {
      console.log(error);
      alert("error occured while editing");
    }
  };
  return (
    <>
      <div className="text-center p-3">
        <h1>Movie Collection Manager</h1>
      </div>
      <div className="d-flex justify-content-evenly flex-wrap p-3">
        <TextField
          onChange={(e) => {
            setMName(e.target.value);
          }}
          value={mName}
          label="Movie Name"
          variant="outlined"
        />
        <TextField
          onChange={(e) => {
            setYor(e.target.value);
          }}
          value={yor}
          label="Release Year"
          variant="outlined"
        />
        <TextField
          onChange={(e) => {
            setDName(e.target.value);
          }}
          value={dName}
          label="Directors Name"
          variant="outlined"
        />
        <TextField
          onChange={(e) => {
            setPoster(e.target.value);
          }}
          value={poster}
          label="Poster URL"
          variant="outlined"
        />
        <TextField
          onChange={(e) => {
            setWatchStatus(e.target.value);
          }}
          value={watchStaus}
          id="outlined-select-currency"
          select
          label="Select"
          defaultValue="Not Watched"
          helperText="select Watch Status"
        >
          {currencies.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>
      </div>
      <div className="text-center p-3">
        {isEdit ? (
          <Button onClick={editFn} variant="contained">
            Edit
          </Button>
        ) : (
          <Button onClick={addMovie} variant="contained">
            Add Movie
          </Button>
        )}
      </div>
      {movieData.length > 0 ? (
        <div className="container-fluid p-5 row row-gap-3">
          {movieData.map((eachMovie) => (
            <div className="col-4">
              <Card sx={{ maxWidth: 345 }}>
                <CardMedia
                  sx={{ height: 140 }}
                  image={eachMovie.poster}
                  title="poster"
                />
                <CardContent>
                  <Typography gutterBottom variant="h5" component="div">
                    {eachMovie.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary" }}>
                    Realease : {eachMovie.yor}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary" }}>
                    Director : {eachMovie.director}
                  </Typography>
                  <Typography className="fw-bold" variant="p">
                    Watch Status : {eachMovie.watchStatus}
                  </Typography>
                </CardContent>
                <CardActions>
                  <button
                    onClick={() => {
                      editMovie(eachMovie);
                    }}
                    className="btn btn-warning"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => {
                      deleteMovie(eachMovie.id);
                    }}
                    className="btn btn-danger"
                  >
                    Delete
                  </button>
                </CardActions>
              </Card>
            </div>
          ))}
        </div>
      ) : (
        <h1>No Movie found!!!!</h1>
      )}
    </>
  );
};

export default Home;
