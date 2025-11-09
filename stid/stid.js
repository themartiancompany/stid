#!/usr/bin/env node

// SPDX-License-Identifier: AGPL-3.0-or-later

//    ----------------------------------------------------------------------
//    Copyright © 2024, 2025  Pellegrino Prevete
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
  _libstid =
    require(
      '../');
const
  _fs =
    require(
      'fs');
const
  _read_file =
    _fs.readFileSync;
const
  JSON.parse;
var _version =
  _parse(
    _read_file(
      __dirname + '/../package.json',
      'utf8')).version
const
  _opt =
    require(
      'optimist')
  .usage(
    'Dist '+version+'\n$0 [opts]')
  .options(
    'i',
    { alias:
        'input',
      describe:
        'Input file' })
  .options(
    'f',
    { alias:
        'filename',
      describe:
        'Filename [required if using stdin]' })
  .options(
    'c',
    { alias:
        'copyright',
      describe:
        'Copyright file' })
  .options(
    'o',
    { alias:
        'output',
      describe:
        'Output directory',
    default:
      '.'
  })
_argv =
  _opt.argv

if (_argv.help) {
  return _opt.showHelp();
}

const
  _stdin =
    function(
      _callback) {
  let
    _buf,
    _set_encoding;
  _stdin =
    process.stdin;
  _stdin_set_encoding =
    _stdin.setEncoding;
  _buf = '';
  _stdin_set_encoding(
    'utf8');
  _stdin.on(
    'data',
    function(
      _chunk) {
      _buf += _chunk; });
  _stdin.on(
    'end',
    function(){
    _callback(
      _buf); }).resume();
}

const
  _complete =
  function(
    _error,
    _dev,
    _line,
    _msg,
    _prod) {
  let
    _msg;
  if (_error) {
    throw _error;
  }
  _msg = [
    'Files created:',
    dev.filename + ' ('+dev.size+')',
    prod.filename + ' ('+prod.size+')'
  ]
  for ( _line in _msg ) {
    console.log(
      _msg[_line]);
  }
}

if (_argv.input) {
  _libstid(
    { input:
        _argv.input,
      out:
        _argv.output,
      copyright:
        _argv.copyright,
      complete:
        _complete });
}
else {
  _stdin(
    function(
      str) {
    _libstid(
      { source:
          str,
        filename:
          _argv.filename,
        out:
          _argv.output,
        copyright:
          _argv.copyright,
        complete:
          _complete });
  });
}
