import fetch from "node-fetch";

const URL = `https://bswmbazkzzilbxoodxmr.supabase.co/rest/v1/products`;
const URL_limited = (set = 0) => `&limit=10&offset=${set}`;

export class ProductsModel {
  static async getAll({ set }) {
    // solo  da los q tienen acceso por el usuario
    const url = `${URL}?select=*&order=enable.desc,created_at.desc,id.asc${URL_limited(set)}`;
    const respuesta = await fetch(url, {
      method: "GET",
      headers: {
        apikey: `${process.env.SUPABASE_KEY}`,
        Authorization: `${process.env.SUPABASE_KEY_Barer}`,
      },
    });

    const data = await respuesta.json();
    return data;
  }

  static async search({ search, set }) {
    const url = `${URL}?select=*&name=ilike.*${search}*&enable=eq.true&order=created_at.desc,id.asc${URL_limited(set)}`;

    const respuesta = await fetch(url, {
      method: "GET",
      headers: {
        apikey: `${process.env.SUPABASE_KEY}`,
        Authorization: `${process.env.SUPABASE_KEY_Barer}`,
      },
    });

    const data = await respuesta.json();
    return data;
  }

  static async getByCategory({ category, set }) {
    // solo  da los q tienen acceso por el usuario
    const url = `${URL}?select=*&category=eq.${category}&order=created_at.desc,id.asc${URL_limited(set)}`;
    const respuesta = await fetch(url, {
      method: "GET",
      headers: {
        apikey: `${process.env.SUPABASE_KEY}`,
        Authorization: `${process.env.SUPABASE_KEY_Barer}`,
      },
    });

    const data = await respuesta.json();
    return data;
  }

  static async getById(id) {
    // solo  da los q tienen acceso por el usuario
    const url = `${URL}?select=*&id=eq.${id}&order=created_at.desc,id.asc`;
    const respuesta = await fetch(url, {
      method: "GET",
      headers: {
        apikey: `${process.env.SUPABASE_KEY}`,
        Authorization: `${process.env.SUPABASE_KEY_Barer}`,
      },
    });

    const data = await respuesta.json();
    return data;
  }

  static async uploadImg({ token, archivo, name, tipo }) {
    try {
      const url = `${URL}/public/${name}`;

      const respuesta = await fetch(url, {
        method: "PUT",
        headers: {
          apikey: `${process.env.SUPABASE_KEY}`,
          Authorization: `Bearer ${token}`,
          "Content-Type": tipo,
        },
        body: archivo.buffer,
      });

      if (!respuesta.ok) {
        const errorText = await respuesta.text();
        throw new Error(
          `Error al guardar en Supabase: ${respuesta.status} ${respuesta.statusText} - ${errorText}`,
        );
      }

      return name;
    } catch (error) {
      throw error;
    }
  }

  static async create({ token, data }) {
    try {
      const url = `${URL}`;
      const respuesta = await fetch(url, {
        method: "POST",
        headers: {
          apikey: `${process.env.SUPABASE_KEY}`,
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify(data),
      });

      console.log(respuesta.ok); // Dice si encuentra un error al guradr en la base de datos
      if (!respuesta.ok) {
        const errorText = await respuesta.text();
        throw new Error(
          `Error al guardar en Supabase: ${respuesta.status} ${respuesta.statusText} - ${errorText}`,
        );
      }

      return "created succesfully";
    } catch (error) {
      throw error;
    }
  }

  static async patch({ token, id, data }) {
    try {
      const url = `${URL}?id=eq.${id}`;
      const respuesta = await fetch(url, {
        method: "PATCH",
        headers: {
          apikey: `${process.env.SUPABASE_KEY}`,
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify(data),
      });

      console.log(respuesta.ok); // Dice si encuentra un error al guradr en la base de datos
      if (!respuesta.ok) {
        const errorText = await respuesta.text();
        throw new Error(
          `Error al guardar en Supabase: ${respuesta.status} ${respuesta.statusText} - ${errorText}`,
        );
      }

      return "updated succesfully";
    } catch (error) {
      throw error;
    }
  }

  static async delete({ token, id }) {
    try {
      const url = `${URL}?id=eq.${id}`;
      const respuesta = await fetch(url, {
        method: "DELETE",
        headers: {
          apikey: `${process.env.SUPABASE_KEY}`,
          Authorization: `Bearer ${token}`,
        },
      });

      console.log(respuesta.ok); // Dice si encuentra un error al guradr en la base de datos
      if (!respuesta.ok) {
        const errorText = await respuesta.text();
        throw new Error(
          `Error al guardar en Supabase: ${respuesta.status} ${respuesta.statusText} - ${errorText}`,
        );
      }

      return "deleted succesfully";
    } catch (error) {
      throw error;
    }
  }

  static async deleteImage({ token, id }) {
    try {
      const url = `${URL}/public/${id}`;

      const respuesta = await fetch(url, {
        method: "DELETE",
        headers: {
          apikey: `${process.env.SUPABASE_KEY}`,
          Authorization: `Bearer ${token}`,
        },
      });

      console.log(respuesta.ok); // Dice si encuentra un error al guradr en la base de datos
      if (!respuesta.ok) {
        const errorText = await respuesta.text();
        throw new Error(
          `Error al guardar en Supabase: ${respuesta.status} ${respuesta.statusText} - ${errorText}`,
        );
      }

      return "Deleted succesfully";
    } catch (error) {
      throw error;
    }
  }
}
