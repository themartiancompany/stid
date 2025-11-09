// SPDX-License-Identifier: AGPL-3.0-or-later

//    ----------------------------------------------------------------------
//    Copyright © 2025  Pellegrino Prevete
//
//    All rights reserved
//    ----------------------------------------------------------------------
//
//    This program is free software: you can redistribute it and/or modify
//    it under the terms of the GNU Affero General Public License as published by
//    the Free Software Foundation, either version 3 of the License, or
//    (at your option) any later version.
//
//    This program is distributed in the hope that it will be useful,
//    but WITHOUT ANY WARRANTY; without even the implied warranty of
//    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
//    GNU Affero General Public License for more details.
//
//    You should have received a copy of the GNU Affero General Public License
//    along with this program.  If not, see <https://www.gnu.org/licenses/>.


const
  _fs =
    require(
      'fs');
const
  _uglify =
    require(
      'uglify-js');
const
  _path =
    require(
      'path');
const
  _filesize =
    require(
      'filesize');

const
  _prod_gen =
    function(
      _source,
      _copyright) {
  let
    _out,
    _ast,
    _ast_mangle,
    _parse,
    _squeeze;
  _ast_mangle =
    _uglify.uglify.ast_mangle;
  _ast_squeeze =
    _uglify.uglify.ast_squeeze;
  _gen_code =
    _uglify.uglify.gen_code;
  _parse =
    _uglify.parser.parse;
  _out =
    _copyright;
  _ast =
    _parse(
      source);
  _ast =
    _ast_mangle(
      _ast);
  _ast =
    _ast_squeeze(
      _ast);
  _out +=
    _gen_code(
      _ast);
  return _out;
}

const
  _prod_filename_get =
    function(
      _dev_file) {
  let
    _basename,
    _ext,
    _extname,
    _path;
  _basename =
    _path.basename;
  _extname =
    _path.extname;
  _ext =
    _extname(
      _dev_file);
  _path =
    _basename(
      _dev_file,
      _ext);
  return _path + '.min' + _ext;
}

const _size_get =
  function(
    _source) {
  let
    _byte_length,
    _bytes,
    _size;
  _byte_length =
    Buffer.byteLength;
  _bytes =
    _byte_length(
      _source);
  _size =
    _filesize(
      _bytes);
  return _size;
}

const libstid =
  function(
    _opts) {
  let
    _basename,
    _complete,
    _dev,
    _dev_file,
    _dev_source,
    _error,
    _msg,
    _path_join,
    _prod,
    _prod_file,
    _prod_source,
    _read_file,
    _write_file;
  _basename =
    fs.basename;
  _path_join =
    path.join;
  _read_file =
    fs.readFileSync;
  _write_file =
    _fs.writeFileSync;
  if (_opts.input) {
    _opts.source =
      _read_file(
        _opts.input,
        'utf8');
  }
  else {
    if ( ! _opts.filename && _opts.complete ) {
      _msg =
        'File name is required when using source.'
      _error =
        new Error(
          _msg);
      _complete =
        _opts.complete(
          _error);
      return _complete;
    }
  }
  _opts.copyright =
    (_opts.copyright) ? _read_file(
                             _opts.copyright,
                             'utf8') + '\n' : '';
  _dev_file =
    ( _opts.input ) ? _basename(
                           _opts.input) : _opts.filename;
  _dev_source =
    _opts.copyright + _opts.source;
  _prod_file =
    _prod_filename_get(
      _dev_file);
  _prod_source =
    _prod_gen(
      _opts.source,
      _opts.copyright);
  _dev = {
    filename:
      _dev_file,
    source:
      _dev_source,
    size:
      _size_get(
        _dev_source)
  }
  _prod = {
    filename:
      _prod_file,
    source:
      _prod_source,
    size:
      _size_get(
        _prod_source)
  }
  if (_opts.out) {
    _dev.filename =
      _path_join(
        _opts.out,
        _dev.filename);
    _prod.filename =
      _path_join(
        _opts.out,
        _prod.filename);
    _write_file(
      _dev.filename,
      _dev.source);
    _write_file(
      _prod.filename,
      _prod.source);
  }
  if (_opts.complete) {
    _opts.complete(
      null,
      _dev,
      _prod)
  }
}

module.exports = libstid;
